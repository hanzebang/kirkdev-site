#!/usr/bin/env bash
# Remote HTTPS (Nginx + Certbot + auto-renew) CLI invoked via `pnpm https`.
# Reads SSH connection info from .local/deploy.env (never committed to Git).
set -euo pipefail

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)
LOCAL="${ROOT}/.local"

die() { printf '错误：%s\n' "$*" >&2; exit 1; }

confirm() {
  local prompt=$1 reply=""
  if [[ ! -t 0 ]]; then
    die '当前非交互终端，已取消远端变更。'
  fi
  printf '%s [y/N] ' "${prompt}" >&2
  read -r reply
  [[ ${reply} =~ ^[Yy]$ ]]
}

show_help() {
  cat <<'EOF'
用法：
  pnpm https add [domain]          # 为域名在 ECS 上配置 Nginx HTTPS、申请 Certbot 证书并验证自动续期（默认读取 .local/deploy.env）
  pnpm https add [domain] --no-www # 仅为主域名申请证书（不附加 www 子域名）
  pnpm https add [domain] --dry-run # 仅检查远端状态并展示变更摘要，不改动 ECS
  pnpm https status [domain]       # 查看 ECS 上证书有效期与自动续期 timer 状态
EOF
}

load_env() {
  [[ -f "${LOCAL}/deploy.env" ]] || die '请先创建 .local/deploy.env（参考 docs/DEPLOY.md）'
  # shellcheck disable=SC1091
  source "${LOCAL}/deploy.env"
  : "${SITE_WWW:=}"
  [[ ${DEPLOY_HOST:-} =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ]] || die '请确认 DEPLOY_HOST'
  [[ ${DEPLOY_USER:-} =~ ^[a-z_][a-z0-9_-]*$ ]] || die '请确认并填写 DEPLOY_USER'
  [[ ${DEPLOY_PORT:-22} =~ ^[1-9][0-9]{0,4}$ ]] &&
    (( ${DEPLOY_PORT:-22} <= 65535 )) || die 'DEPLOY_PORT 不合法'
  [[ ${DEPLOY_KEY:-} == /* && -f ${DEPLOY_KEY} && -r ${DEPLOY_KEY} ]] ||
    die '请确认本地私钥文件路径（不要把私钥复制进项目）'
  [[ ${WEB_ROOT:-} =~ ^/var/www/[a-zA-Z0-9][a-zA-Z0-9_-]*$ ]] ||
    die 'WEB_ROOT 必须是 /var/www 下的独立目录'
  SSH=(ssh -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes
    -o ConnectTimeout=10 -p "${DEPLOY_PORT:-22}" -i "${DEPLOY_KEY}" "${DEPLOY_USER}@${DEPLOY_HOST}")
}

validate_domain() {
  local d=$1
  local domain_re='^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$'
  [[ ${d} =~ ${domain_re} ]] || die "域名格式不合法：${d}"
}

remote_bash() {
  local script_body=$1
  shift
  local code
  code=$(printf '%s' "${script_body}" | base64 | tr -d '\n')
  "${SSH[@]}" "bash -c \"\$(printf %s '${code}' | base64 -d)\" _ $*"
}

cmd_status() {
  load_env
  local domain="${1:-${SITE_HOST:-}}"
  [[ -n ${domain} ]] || die '请传入域名或在 .local/deploy.env 中配置 SITE_HOST'
  validate_domain "${domain}"
  local cert_name="${CERT_NAME:-${domain}-web}"
  if [[ ${domain} != "${SITE_HOST:-}" ]]; then
    cert_name="${domain}-web"
  fi

  local remote_code
  remote_code=$(cat <<'REMOTE'
set -euo pipefail
domain=$1 cert_name=$2
printf '=== Certbot 证书 (%s) ===\n' "$cert_name"
certbot certificates --cert-name "$cert_name" 2>&1 || true
printf '\n=== 自动续期定时器 ===\n'
systemctl list-timers '*certbot*' --no-pager 2>/dev/null || crontab -l 2>/dev/null | grep -i certbot || printf '(未检测到 systemd timer 或 root crontab)\n'
printf '\n=== Nginx 续期 Hook ===\n'
ls -la /etc/letsencrypt/renewal-hooks/deploy 2>/dev/null || printf '(无 deploy hooks 目录)\n'
REMOTE
)
  remote_bash "${remote_code}" "${domain}" "${cert_name}"
}

cmd_add() {
  load_env
  local domain="" no_www=0 dry_run=0

  while [[ $# -gt 0 ]]; do
    case "$1" in
      --) ;;
      --no-www) no_www=1 ;;
      --dry-run) dry_run=1 ;;
      -h|--help) show_help; exit 0 ;;
      -*) die "未知参数：${1}（用法见 pnpm https --help）" ;;
      *)
        [[ -z ${domain} ]] || die "重复指定域名：${1}"
        domain=$1
        ;;
    esac
    shift
  done

  if [[ -z ${domain} ]]; then
    domain="${SITE_HOST:-}"
  fi
  [[ -n ${domain} ]] || die '请指定域名（例如 pnpm https add example.com）或在 .local/deploy.env 中配置 SITE_HOST'
  validate_domain "${domain}"

  local www_domain=""
  if (( ! no_www )); then
    if [[ ${domain} == "${SITE_HOST:-}" ]]; then
      www_domain="${SITE_WWW:-}"
    elif [[ ${domain} != www.* ]]; then
      www_domain="www.${domain}"
    fi
  fi
  if [[ -n ${www_domain} ]]; then
    validate_domain "${www_domain}"
  fi

  local cert_name="${domain}-web"
  if [[ ${domain} == "${SITE_HOST:-}" && -n ${CERT_NAME:-} ]]; then
    cert_name="${CERT_NAME}"
  fi
  local conf_slug
  conf_slug=$(printf '%s' "${domain}" | tr '.' '-')
  local conf_path="/etc/nginx/conf.d/${conf_slug}.conf"

  printf '==> 检查 ECS 远端环境与证书状态...\n' >&2
  local precheck_code
  precheck_code=$(cat <<'REMOTE'
set -euo pipefail
domain=$1 www=$2 cert_name=$3 conf_path=$4 web_root=$5
for cmd in nginx certbot install; do
  command -v "$cmd" >/dev/null 2>&1 || { printf 'Missing command on ECS: %s\n' "$cmd" >&2; exit 1; }
done
[[ -d /etc/nginx/conf.d ]] || { printf '/etc/nginx/conf.d does not exist on ECS\n' >&2; exit 1; }
if [[ -d "/etc/letsencrypt/live/$cert_name" ]]; then
  printf 'CertExists: yes\n'
else
  printf 'CertExists: no\n'
fi
if [[ -f "$conf_path" ]]; then
  printf 'ConfExists: yes\n'
else
  printf 'ConfExists: no\n'
fi
if systemctl list-timers '*certbot*' --no-pager 2>/dev/null | grep -qi certbot; then
  printf 'RenewTimer: active\n'
else
  printf 'RenewTimer: none\n'
fi
if ls /etc/letsencrypt/renewal-hooks/deploy/*.sh >/dev/null 2>&1; then
  printf 'DeployHook: present\n'
else
  printf 'DeployHook: none\n'
fi
REMOTE
)
  local precheck_out cert_exists conf_exists renew_timer deploy_hook
  precheck_out=$(remote_bash "${precheck_code}" "${domain}" "${www_domain:-none}" "${cert_name}" "${conf_path}" "${WEB_ROOT}")
  cert_exists=$(printf '%s\n' "${precheck_out}" | awk -F': ' '/^CertExists:/ {print $2}')
  conf_exists=$(printf '%s\n' "${precheck_out}" | awk -F': ' '/^ConfExists:/ {print $2}')
  renew_timer=$(printf '%s\n' "${precheck_out}" | awk -F': ' '/^RenewTimer:/ {print $2}')
  deploy_hook=$(printf '%s\n' "${precheck_out}" | awk -F': ' '/^DeployHook:/ {print $2}')

  local domain_list="${domain}"
  [[ -z ${www_domain} ]] || domain_list="${domain} + ${www_domain}"

  cat <<EOF

================ HTTPS 配置确认 ================
  目标域名: ${domain_list}
  远端主机: ${DEPLOY_USER}@${DEPLOY_HOST}
  站点目录: ${WEB_ROOT}/current
  Nginx配置: ${conf_path} ($( [[ ${conf_exists} == "yes" ]] && printf '将备份后更新' || printf '新建' ))
  证书名称: ${cert_name} ($( [[ ${cert_exists} == "yes" ]] && printf '已存在，直接复用' || printf '通过 certbot webroot 新申请' ))
  自动续期: timer=${renew_timer}, reload-hook=${deploy_hook}（缺失时自动补齐并跑 renew --dry-run）
================================================
EOF

  if (( dry_run )); then
    printf '[DRY-RUN 完成] 未修改 ECS 上的 Nginx 或证书。\n'
    exit 0
  fi

  if ! confirm "确认为 ${domain} 配置 HTTPS 并启用自动续期吗？"; then
    printf '已取消操作，ECS 未做任何变更。\n'
    exit 0
  fi

  local apply_code
  apply_code=$(cat <<'REMOTE'
set -euo pipefail
domain=$1 www=$2 cert_name=$3 conf_path=$4 web_root=$5
[[ $www == "none" ]] && www=""

# Ensure ACME webroot exists
install -d -m 0755 "$web_root" "$web_root/releases" "$web_root/acme"
[[ -e "$web_root/.kirk-static-deploy-v1" ]] || install -m 0644 /dev/null "$web_root/.kirk-static-deploy-v1"

backup=""
if [[ -f "$conf_path" ]]; then
  backup="${conf_path}.bak.$(date +%Y%m%d%H%M%S)"
  cp -a "$conf_path" "$backup"
fi

restore_conf() {
  if [[ -n $backup && -f $backup ]]; then
    mv -f "$backup" "$conf_path"
  else
    rm -f "$conf_path"
  fi
  nginx -t >/dev/null 2>&1 && nginx -s reload >/dev/null 2>&1 || true
}

names=$domain
[[ -z $www ]] || names="$domain $www"

# 1. Issue certificate if missing (using temporary HTTP bootstrap vhost)
if [[ ! -f "/etc/letsencrypt/live/$cert_name/fullchain.pem" ]]; then
  printf '==> [1/4] 写入临时 HTTP 配置用于 ACME 验证...\n'
  cat > "$conf_path" <<EOF
server {
    listen 80;
    server_name $names;
    location ^~ /.well-known/acme-challenge/ {
        root $web_root/acme;
        default_type text/plain;
        try_files \$uri =404;
    }
    location / { return 404; }
}
EOF
  if ! nginx -t; then
    restore_conf
    printf '错误：Nginx 临时配置校验失败，已回滚。\n' >&2
    exit 1
  fi
  nginx -s reload

  printf '==> [2/4] 调用 certbot 申请专用 SSL 证书 (%s)...\n' "$cert_name"
  certbot_args=(certonly --webroot -w "$web_root/acme" --cert-name "$cert_name" -d "$domain" --non-interactive --agree-tos)
  [[ -z $www ]] || certbot_args+=(-d "$www")
  if ! certbot "${certbot_args[@]}"; then
    restore_conf
    printf '错误：Certbot 申请证书失败，已回滚 Nginx 配置。\n' >&2
    exit 1
  fi
else
  printf '==> [1/4] 检测到证书 %s 已存在，跳过重复申请。\n' "$cert_name"
fi

# 2. Write production HTTPS vhost
printf '==> [3/4] 写入正式 HTTPS Nginx 配置并重载...\n'
{
  cat <<EOF
server {
    listen 80;
    server_name $names;
    location ^~ /.well-known/acme-challenge/ {
        root $web_root/acme;
        default_type text/plain;
        try_files \$uri =404;
    }
    location / { return 301 https://$domain\$request_uri; }
}

server {
    listen 443 ssl http2;
    server_name $domain;
    ssl_certificate /etc/letsencrypt/live/$cert_name/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$cert_name/privkey.pem;
    root $web_root/current;
    index index.html;
    location / {
        try_files \$uri \$uri/ =404;
    }
}
EOF
  if [[ -n $www ]]; then
    cat <<EOF

server {
    listen 443 ssl http2;
    server_name $www;
    ssl_certificate /etc/letsencrypt/live/$cert_name/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$cert_name/privkey.pem;
    return 301 https://$domain\$request_uri;
}
EOF
  fi
} > "$conf_path"

if ! nginx -t; then
  restore_conf
  printf '错误：Nginx HTTPS 配置校验失败，已回滚。\n' >&2
  exit 1
fi
nginx -s reload

# 3. Ensure deploy reload hook exists and verify auto-renew with --dry-run
printf '==> [4/4] 检查自动续期配置并执行 renew --dry-run...\n'
install -d -m 0755 /etc/letsencrypt/renewal-hooks/deploy
if ! ls /etc/letsencrypt/renewal-hooks/deploy/*.sh >/dev/null 2>&1; then
  cat > /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh <<'HOOK'
#!/bin/sh
nginx -t && nginx -s reload
HOOK
  chmod 0755 /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
  printf '已补充 /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh\n'
fi

certbot renew --cert-name "$cert_name" --dry-run
printf '[OK] ECS 上 %s 的 HTTPS 与自动续期已就绪。\n' "$domain"
REMOTE
)

  remote_bash "${apply_code}" "${domain}" "${www_domain:-none}" "${cert_name}" "${conf_path}" "${WEB_ROOT}"

  printf '\n==> 验证外部 HTTPS 访问与 301 跳转...\n'
  local status info
  status=$(curl -fsS -o /dev/null -w '%{http_code}' --max-time 15 "https://${domain}/")
  printf '  [OK] %s https://%s/\n' "${status}" "${domain}"
  info=$(curl -fsS -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 15 "http://${domain}/")
  printf '  [OK] http://%s/ -> %s\n' "${domain}" "${info}"
  if [[ -n ${www_domain} ]]; then
    info=$(curl -fsS -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 15 "https://${www_domain}/")
    printf '  [OK] https://%s/ -> %s\n' "${www_domain}" "${info}"
  fi
  printf '\n[OK] 全部完成！https://%s 已启用 HTTPS 并通过自动续期校验。\n' "${domain}"
}

if [[ "${1:-}" == "--" ]]; then
  shift
fi

subcmd="${1:-}"
shift || true

case "${subcmd}" in
  add) cmd_add "$@" ;;
  status) cmd_status "$@" ;;
  -h|--help|"") show_help ;;
  *) die "未知子命令：${subcmd}（可用 add、status 或 --help）" ;;
esac
