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

## 1. 首次上站：先核对现有 Nginx 和证书

在 Mac 执行 `bash scripts/deploy.sh nginx`，只在本地产生 `.local/nginx/` 内的配置。

以下操作由你在 ECS 上手动执行：

1. 核对 DNS、公网 IP、入站 TCP 80/443、备案接入。用 `sudo nginx -T` 确认活动配置的 include 目录，并确认主域名及 www 没有被现有 vhost 占用。用 `sudo certbot certificates` 查是否已有专用证书，**不要复用或修改邮箱证书**。如果相同域名已用于 Webmail 或现有站点，先停下来决定如何合并，不叠加同名 vhost。若这台机子的 HTTP/HTTPS 使用特定监听地址，或域名有 AAAA，先按现有配置调整模板中的监听地址；模板默认 IPv4。
2. 只在你确认 `WEB_ROOT` 是一个尚不存在的专用目录时新建它。将下方占位值替换为本机配置（Linux GNU 工具，`flock` 来自 util-linux）。不要对现有站点或邮件目录执行命令：

   ```bash
   test ! -e /var/www/example-site && test ! -L /var/www/example-site &&
     sudo install -d -m 0755 -o site-deploy /var/www/example-site /var/www/example-site/releases &&
     sudo install -d -m 0755 /var/www/example-site/acme &&
     sudo install -m 0644 /dev/null /var/www/example-site/.kirk-static-deploy-v1
   ```

3. 把生成的 `bootstrap.conf` 安装成一个**独立的新 vhost**，第一次不要覆盖任何现有文件。运行 `sudo nginx -t`，**也看有无 conflicting server name 等警告**；没有冲突再手动 graceful reload（例如 `sudo nginx -s reload`，若实例由特定 service 管理则用该实例的 reload）。不要 restart。将测试文件放到 `WEB_ROOT/acme/.well-known/acme-challenge/`，确认两个域名（如果启用 www）都能从外网通过 HTTP 取到它。
4. 如没有这个专用证书，将生成的 `issue-cert.sh` 拷到 ECS，审阅后手动运行 `sudo sh issue-cert.sh --apply`。它只在该专用证书尚不存在时申请，不安装证书或改 Nginx。等价的命令示例（不用 www 时删第二个 `-d`）：

   ```bash
   sudo certbot certonly --webroot -w /var/www/example-site/acme --cert-name example.com-web -d example.com -d www.example.com
   ```

   不用 `--standalone` 或 `--nginx`，不让 Certbot 停 Nginx 或修改现有站点。保留 ACME 的 HTTP location 供续期。如果已有专用证书，先核对其覆盖域名、续期方式及实际路径，不重复申请。
5. 用 `site.conf` 替换**刚才自己的** bootstrap vhost，保留自己的备份。再 `sudo nginx -t`，确认无冲突才 graceful reload。测试失败先恢复本站配置，不动其他 vhost。若机器的 Nginx 配置限制可跟随的软链，需确认允许 Nginx 读取本站的 `current`，不要为此修改全局配置。
6. 查已有 Certbot 续期任务；不要创建重复的定时器。仅在它没有适用的 Nginx reload hook 时，才把生成的 `renew-hook.sh` 以 root 所有、0755 权限装到既有 deploy hooks 目录下的独立文件。它只对本站专用证书生效；若 Nginx 由非默认实例管理，先改成该实例的测试/reload 命令。用 `sudo certbot renew --cert-name example.com-web --dry-run` 验证本站续期，不对邮箱证书发起试跑。配置首次上线与重新加载不属于日常部署操作。

站点切换前 HTTPS 可以暂时没有内容；可先上传并激活首个版本，再替换 TLS vhost。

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
