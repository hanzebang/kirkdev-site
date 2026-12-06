#!/usr/bin/env bash
# Interactive static-site deploy CLI (invoked via `pnpm run deploy`).
# Defaults to deploying verified GitHub Release artifacts; .local/deploy.env is
# trusted local shell input (never committed to Git).
set -euo pipefail

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)
LOCAL="$ROOT/.local"
REMOTE_SCRIPT="$ROOT/scripts/remote-deploy.sh"

die() { printf '错误：%s\n' "$*" >&2; exit 1; }

confirm() {
  local prompt=$1 reply=""
  if [[ ! -t 0 ]]; then
    die '当前非交互终端，已取消线上变更。'
  fi
  printf '%s [y/N] ' "$prompt" >&2
  read -r reply
  [[ $reply =~ ^[Yy]$ ]]
}

load_config() {
  [[ -f "$LOCAL/deploy.env" ]] || die '请先创建 .local/deploy.env（参考 docs/DEPLOY.md）'
  # shellcheck disable=SC1091
  source "$LOCAL/deploy.env"
  : "${SITE_WWW:=}"
  local domain_re='^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$'
  [[ ${SITE_HOST:-} =~ $domain_re ]] || die 'SITE_HOST 不合法'
  [[ -z $SITE_WWW || ( $SITE_WWW =~ $domain_re && $SITE_WWW != "$SITE_HOST" ) ]] ||
    die 'SITE_WWW 不合法或与主域名相同'
  [[ ${WEB_ROOT:-} =~ ^/var/www/[a-zA-Z0-9][a-zA-Z0-9_-]*$ ]] ||
    die 'WEB_ROOT 必须是 /var/www 下的独立目录'
  [[ ${CERT_NAME:-} =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*-web$ ]] ||
    die 'CERT_NAME 必须是专用的 *-web 证书名'
}

load_ssh() {
  load_config
  [[ ${DEPLOY_HOST:-} =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ]] || die '请确认 DEPLOY_HOST'
  [[ ${DEPLOY_USER:-} =~ ^[a-z_][a-z0-9_-]*$ ]] || die '请确认并填写 DEPLOY_USER'
  [[ ${DEPLOY_PORT:-22} =~ ^[1-9][0-9]{0,4}$ ]] &&
    (( ${DEPLOY_PORT:-22} <= 65535 )) || die 'DEPLOY_PORT 不合法'
  [[ ${DEPLOY_KEY:-} == /* && -f $DEPLOY_KEY && -r $DEPLOY_KEY ]] ||
    die '请确认本地私钥文件路径（不要把私钥复制进项目）'
  SSH=(ssh -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes
    -o ConnectTimeout=10 -p "${DEPLOY_PORT:-22}" -i "$DEPLOY_KEY" "$DEPLOY_USER@$DEPLOY_HOST")
}

remote_exec() {
  local code
  code=$(base64 < "$REMOTE_SCRIPT" | tr -d '\n')
  "${SSH[@]}" "bash -c \"\$(printf %s '$code' | base64 -d)\" _ $WEB_ROOT $*"
}

verify_sha256() {
  local dir=$1
  if command -v shasum >/dev/null 2>&1; then
    (cd "$dir" && shasum -a 256 -c SHA256SUMS.txt >&2)
  elif command -v sha256sum >/dev/null 2>&1; then
    (cd "$dir" && sha256sum -c SHA256SUMS.txt >&2)
  else
    die '缺少 shasum 或 sha256sum，无法校验产物完整性'
  fi
}

fetch_github_release() {
  local tag=$1
  command -v gh >/dev/null 2>&1 || die '未找到 gh CLI，请先安装并执行 gh auth login'

  if [[ -z $tag ]]; then
    tag=$(gh release view --json tagName --jq .tagName 2>/dev/null) ||
      die '无法获取最新 GitHub Release（请确认已执行 pnpm release 发布至少一个版本，或先登录 gh）'
  fi

  [[ $tag =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] ||
    die "版本号格式不合法：${tag}（应为 vX.Y.Z，例如 v0.0.2）"

  local archive="kirkdev-site-${tag}.tar.gz"
  umask 077
  mkdir -p "$LOCAL/releases"
  local stage
  stage=$(mktemp -d "$LOCAL/releases/.gh.XXXXXXXX")
  trap 'rm -rf "$stage"' EXIT

  printf '==> [1/2] 从 GitHub Release 下载 %s 产物与校验文件\n' "$tag" >&2
  gh release download "$tag" \
    --pattern "$archive" \
    --pattern "SHA256SUMS.txt" \
    --dir "$stage" >&2 ||
    die "下载 GitHub Release $tag 失败（请确认该 Release 已完成构建并包含 $archive 与 SHA256SUMS.txt）"

  verify_sha256 "$stage" || die "SHA256 校验失败，已中止部署"

  mv "$stage/$archive" "$LOCAL/releases/${tag}.tar.gz"
  rm -rf "$stage"
  trap - EXIT
  printf '%s\n' "$tag"
}

pack_local_dist() {
  cd "$ROOT"
  printf '==> [1/2] 运行本地隐私自检与静态构建 (pnpm check)\n' >&2
  pnpm check >&2

  local rev stamp id tmp
  rev=$(git rev-parse --short HEAD)
  stamp=$(date -u +%Y%m%dT%H%M%SZ)
  id="$stamp-$rev-$(printf '%04d' "$((RANDOM % 10000))")"
  umask 077
  mkdir -p "$LOCAL/releases"
  tmp=$(mktemp "$LOCAL/releases/.build.XXXXXXXX")
  trap 'rm -f "$tmp"' EXIT
  COPYFILE_DISABLE=1 tar -czf "$tmp" -C dist .
  [[ ! -e "$LOCAL/releases/$id.tar.gz" ]] || die 'release ID 已存在，请重跑'
  mv "$tmp" "$LOCAL/releases/$id.tar.gz"
  trap - EXIT
  printf '%s\n' "$id"
}

verify_live() {
  local path url status info
  for path in / /en/ /projects/screenshot/privacy/; do
    url="https://$SITE_HOST$path"
    status=$(curl -fsS -o /dev/null -w '%{http_code}' --max-time 15 "$url")
    [[ $status == 200 ]] || die "$url 返回 $status，并非 200"
    printf '  [OK] %s %s\n' "$status" "$url"
  done
  for url in "http://$SITE_HOST/" ${SITE_WWW:+"http://$SITE_WWW/"} ${SITE_WWW:+"https://$SITE_WWW/"}; do
    info=$(curl -fsS -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 15 "$url")
    [[ $info == "301 https://$SITE_HOST/" ]] || die "$url 未按预期跳转：$info"
    printf '  [OK] %s -> %s\n' "$url" "$info"
  done
}

cmd_deploy() {
  cd "$ROOT"
  local dry_run=0 use_local=0 target_tag=""

  while [[ $# -gt 0 ]]; do
    case "$1" in
      --) ;;
      --dry-run) dry_run=1 ;;
      --local) use_local=1 ;;
      v[0-9]*.[0-9]*.[0-9]*)
        [[ -z $target_tag ]] || die "重复指定版本号：$1"
        target_tag=$1
        ;;
      *)
        die "未知参数：$1（用法见 pnpm run deploy --help）"
        ;;
    esac
    shift
  done

  if (( use_local )) && [[ -n $target_tag ]]; then
    die '--local 与指定 GitHub Release 版本号不能同时使用'
  fi

  local release source_desc verify_note=""
  if (( use_local )); then
    release=$(pack_local_dist)
    source_desc="本地构建 ($release)"
    if ! git diff --quiet HEAD -- src public package.json pnpm-lock.yaml astro.config.mjs; then
      verify_note="pnpm check 通过（注意：包含本地未提交改动）"
    else
      verify_note="pnpm check 通过"
    fi
  else
    release=$(fetch_github_release "$target_tag")
    source_desc="GitHub Release ($release)"
    verify_note="SHA256 校验通过"
  fi

  local artifact="$LOCAL/releases/$release.tar.gz"
  local size
  size=$(du -h "$artifact" | awk '{print $1}')

  printf '==> [2/2] 检查 ECS 远端状态\n' >&2
  load_ssh
  local remote_status remote_init current_ver previous_ver remote_exists
  remote_status=$(remote_exec check "$release")
  remote_init=$(printf '%s\n' "$remote_status" | awk -F': ' '/^Initialized:/ {print $2}')
  current_ver=$(printf '%s\n' "$remote_status" | awk -F': ' '/^Current:/ {print $2}')
  previous_ver=$(printf '%s\n' "$remote_status" | awk -F': ' '/^Previous:/ {print $2}')
  remote_exists=$(printf '%s\n' "$remote_status" | awk -F': ' '/^Exists:/ {print $2}')

  local action_desc="上传归档 -> 原子切换 current -> 线上路由/TLS 验收"
  local init_note="已就绪"
  if [[ $remote_init == "no" ]]; then
    init_note="尚未创建（确认后自动初始化 ${WEB_ROOT}）"
    action_desc="自动创建站点目录 -> 上传归档 -> 原子切换 current -> 线上路由/TLS 验收"
  elif [[ $remote_exists == "yes" ]]; then
    action_desc="远端已存在该版本，直接原子切换 current -> 线上路由/TLS 验收"
  fi

  cat <<EOF

================ 部署确认 ================
  产物来源: $source_desc
  校验状态: $verify_note
  目标站点: https://$SITE_HOST
  远端主机: $DEPLOY_USER@$DEPLOY_HOST:$WEB_ROOT
  目录状态: $init_note
  线上当前: ${current_ver:-(none)}
  线上上版: ${previous_ver:-(none)}
  本次版本: $release ($size)
  执行动作: $action_desc
==========================================
EOF

  if (( dry_run )); then
    printf '[DRY-RUN 完成] 本地缓存路径 %s，未修改 ECS。\n' "$artifact"
    exit 0
  fi

  if [[ $current_ver == "$release" ]]; then
    printf '线上当前已是 %s，无需重复部署。\n' "$release"
    exit 0
  fi

  if ! confirm '确认部署到线上吗？'; then
    printf '已取消部署，ECS 未做任何变更。\n'
    exit 0
  fi

  if [[ $remote_exists != "yes" ]]; then
    printf '\n==> 上传构建包至 ECS...\n'
    remote_exec upload "$release" < "$artifact"
  else
    printf '\n==> 远端已存在 %s，跳过重复上传。\n' "$release"
  fi

  printf '==> 原子切换 current 软链接...\n'
  remote_exec activate "$release"

  printf '==> 执行线上路由与跳转验收...\n'
  verify_live

  printf '\n[OK] 部署完成：%s（如需回退可运行 pnpm run deploy --rollback）\n' "$release"
}

cmd_rollback() {
  load_ssh
  local remote_status current_ver previous_ver
  remote_status=$(remote_exec check)
  current_ver=$(printf '%s\n' "$remote_status" | awk -F': ' '/^Current:/ {print $2}')
  previous_ver=$(printf '%s\n' "$remote_status" | awk -F': ' '/^Previous:/ {print $2}')

  cat <<EOF

================ 回退确认 ================
  目标站点: https://$SITE_HOST
  远端主机: $DEPLOY_USER@$DEPLOY_HOST:$WEB_ROOT
  线上当前: ${current_ver:-(none)}
  将回退至: ${previous_ver:-(none)}
==========================================
EOF

  [[ -n $previous_ver && $previous_ver != "(none)" ]] || die '没有可回退的上一版本'
  if ! confirm '确认回退到上一版本吗？'; then
    printf '已取消回退，ECS 未做任何变更。\n'
    exit 0
  fi

  remote_exec rollback
  printf '==> 执行线上路由与跳转验收...\n'
  verify_live
  printf '\n[OK] 回退完成并验收通过。\n'
}

cmd_nginx() {
  load_config
  umask 077
  local out="$LOCAL/nginx" names="$SITE_HOST"
  mkdir -p "$out"
  [[ -z $SITE_WWW ]] || names="$names $SITE_WWW"

  challenge() {
    cat <<CONF
    location ^~ /.well-known/acme-challenge/ {
        root $WEB_ROOT/acme;
        default_type text/plain;
        try_files \$uri =404;
    }
CONF
  }
  http_block() {
    printf 'server {\n    listen 80;\n    server_name %s;\n' "$names"
    challenge
    printf '    location / { %s }\n}\n' "$1"
  }
  tls_block() {
    printf '    ssl_certificate /etc/letsencrypt/live/%s/fullchain.pem;\n' "$CERT_NAME"
    printf '    ssl_certificate_key /etc/letsencrypt/live/%s/privkey.pem;\n' "$CERT_NAME"
  }

  http_block 'return 404;' > "$out/bootstrap.conf"
  {
    http_block "return 301 https://$SITE_HOST\$request_uri;"
    printf '\nserver {\n    listen 443 ssl;\n    server_name %s;\n' "$SITE_HOST"
    tls_block
    cat <<CONF
    root $WEB_ROOT/current;
    index index.html;
    location / {
        try_files \$uri \$uri/ =404;
    }
}
CONF
    if [[ -n $SITE_WWW ]]; then
      printf '\nserver {\n    listen 443 ssl;\n    server_name %s;\n' "$SITE_WWW"
      tls_block
      printf '    return 301 https://%s$request_uri;\n}\n' "$SITE_HOST"
    fi
  } > "$out/site.conf"

  cat > "$out/renew-hook.sh" <<HOOK
#!/bin/sh
# Optional: only reload for this site's own lineage.
[ "\${RENEWED_LINEAGE:-}" = "/etc/letsencrypt/live/$CERT_NAME" ] || exit 0
nginx -t && nginx -s reload
HOOK

  cat > "$out/issue-cert.sh" <<ISSUE
#!/bin/sh
set -eu
[ "\${1:-}" = "--apply" ] || { echo "Run on the ECS after verifying the ACME URL; add --apply." >&2; exit 1; }
[ "\$(id -u)" = 0 ] || { echo "Run with sudo on the ECS." >&2; exit 1; }
[ -d "$WEB_ROOT/acme" ] && [ -f "$WEB_ROOT/.kirk-static-deploy-v1" ] || {
    echo "Dedicated ACME directory or site marker missing." >&2; exit 1;
}
for existing in "/etc/letsencrypt/live/$CERT_NAME" "/etc/letsencrypt/renewal/$CERT_NAME.conf"; do
    if [ -e "\$existing" ] || [ -L "\$existing" ]; then
        echo "A matching certificate already exists; inspect it instead of issuing again." >&2
        exit 1
    fi
done
exec certbot certonly --webroot -w "$WEB_ROOT/acme" --cert-name "$CERT_NAME" -d "$SITE_HOST"${SITE_WWW:+ -d "$SITE_WWW"}
ISSUE

  printf '已生成 .local/nginx/ 内的站点配置和 Certbot 脚本；没有连接 ECS。\n'
}

show_help() {
  cat <<'EOF'
用法：
  pnpm run deploy [vX.Y.Z]   # 默认拉取最新（或指定）GitHub Release 产物，SHA256 校验并确认 (y/N) 后部署至 ECS
  pnpm run deploy --dry-run  # 预演下载校验与远端预检，展示部署摘要，不写入 ECS
  pnpm run deploy --local    # 按需改用本地构建产物部署（应急调试用）
  pnpm run deploy --rollback # 展示版本信息，输入 y 确认回退到上一版并验收
  bash scripts/deploy.sh nginx # 首次上站时生成 .local/nginx/ 模板配置
EOF
}

if [[ "${1:-}" == "--" ]]; then
  shift
fi

case "${1:-}" in
  --rollback|rollback) cmd_rollback ;;
  nginx) cmd_nginx ;;
  -h|--help) show_help ;;
  *) cmd_deploy "$@" ;;
esac
