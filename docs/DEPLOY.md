# 手动部署静态站点

只上传 Astro 的静态产物，不需要 PM2、远端 Node 或远端 Git。常规更新仅切换本网站目录的软链接，不操作 Nginx、Certbot 或邮件进程。脚本不读取私钥内容，也不修改 DNS、系统安全组或邮件配置。

## 0. 本地设置

真实环境值只存于忽略目录 `.local/`，其中 `deploy.env` 是你自己的可信 shell 配置，不要 source 别人给的文件。**不要把私钥本体复制到项目里。** 已有私钥保留在原处，下面只填路径。首次连接前通过 ECS 控制台比对服务器 SSH 主机密钥指纹，再用常规 SSH 存入本机 known_hosts；发布脚本不接受未知主机或变更过的主机密钥。

```bash
mkdir -p .local
chmod 700 .local
# 首次可从下面复制到 .local/deploy.env，然后 chmod 600
DEPLOY_HOST=203.0.113.10
DEPLOY_USER=site-deploy
DEPLOY_PORT=22
DEPLOY_KEY="$HOME/.ssh/your-deploy-key"
SITE_HOST=example.com
SITE_WWW=www.example.com  # 不用 www 时留空
WEB_ROOT=/var/www/example-site
CERT_NAME=example.com-web
```

可使用独立发布账号或 `root` 登录 ECS（脚本通过 `/var/www/<站点目录>` 与 `.kirk-static-deploy-v1` 标记限定操作范围）。用 Node ≥22.12、pnpm 10 构建；不必升级到 pnpm 11。

## 1. 首次上站：一键配置 HTTPS 与自动续期

如果 ECS 上已装好 Nginx 和 Certbot（且域名 DNS 已解析到 ECS），可以直接在 Mac 上运行一键配置脚本（支持 `y/N` 确认、失败自动回滚、只操作本站独立配置）：

```bash
# 为指定域名（或省略域名，默认读取 .local/deploy.env 的 SITE_HOST）配置 HTTPS 与自动续期
pnpm https add kirkdev.cn

# 仅预检与查看配置摘要，不修改 ECS
pnpm https add kirkdev.cn --dry-run

# 查看远端证书有效期与自动续期 timer 状态
pnpm https status kirkdev.cn
```

脚本会自动完成：检查 ECS 环境 → 写入临时 HTTP ACME 配置 → 用 `certbot certonly --webroot` 申请专用证书（不碰其他域名/邮箱证书）→ 切换为正式 HTTPS + 301 跳转配置 → 检查并补齐 Nginx 重载 hook → 执行 `certbot renew --dry-run` 验证自动续期 → 外部 HTTPS 验收。

若需手动离线生成模板审阅，仍可运行 `bash scripts/deploy.sh nginx` 在本地生成 `.local/nginx/` 内的配置文件。

## 2. 日常从 Mac 部署

日常更新只需先发版再部署（注：`pnpm deploy` 是 pnpm 内置的 workspace 命令，因此部署使用 `pnpm run deploy`）：

```bash
# 1. 发版归档：更新 package.json 版本号、打 vX.Y.Z tag 并推送，触发 GitHub Actions 构建并上传 Release 产物
pnpm release

# 2. 部署上线：默认拉取最新 GitHub Release 产物（需本机已登录 gh CLI），SHA256 校验通过并查完 ECS 状态后，
#    展示关键信息，输入 y 确认即自动上传、原子切换并完成线上验收
pnpm run deploy
```

其他按需参数：

```bash
# 部署指定 GitHub Release 版本
pnpm run deploy v0.0.2

# 仅预演（下载校验并展示部署摘要即退出，不修改 ECS）
pnpm run deploy --dry-run

# 应急时改用本地构建产物部署（不从 GitHub Release 拉取）
pnpm run deploy --local

# 回退到上一版本（同样展示版本信息，输入 y 确认后切换并自动验收）
pnpm run deploy --rollback
```

底层由 [scripts/deploy.sh](../scripts/deploy.sh) 与远端只传不装的 [scripts/remote-deploy.sh](../scripts/remote-deploy.sh) 支撑：

- 默认由本机通过 `gh release download` 拉取 `kirkdev-site-vX.Y.Z.tar.gz` 与 `SHA256SUMS.txt` 并校验哈希，再经 SSH 上传到 ECS（国内 ECS 无需直连 GitHub，且线上产物与 GitHub Release 完全一致）。
- 下载/打包归档缓存在 `.local/releases/`（已列入 `.gitignore`，不会提交）；脚本不自动删除旧包。
- 上传与切换均为原子操作，不会 reload Nginx，也不触碰邮件 DNS、证书或进程。

链接仅针对本站，常规上线不改变邮件相关的 DNS（MX/TXT）、证书、站点配置或进程。
