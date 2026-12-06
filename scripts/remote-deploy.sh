#!/usr/bin/env bash
# Sent inline via SSH; no server-side install. Linux GNU utilities required.
set -euo pipefail
root=$1 op=$2 release=${3:-}
fail() { printf '%s\n' "$*" >&2; exit 1; }
[[ $root =~ ^/var/www/[a-zA-Z0-9][a-zA-Z0-9_-]*$ ]] ||
  fail 'WEB_ROOT must be a direct subdirectory under /var/www'

valid_id() {
  [[ $1 =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ || $1 =~ ^[0-9]{8}T[0-9]{6}Z-[0-9a-f]{7,40}-[0-9]{4}$ ]]
}
valid_release() {
  valid_id "$1" && [[ ! -L "$root/releases/$1" && -s "$root/releases/$1/index.html" ]]
}
read_link_id() {
  local target
  target=$(readlink "$root/$1") || return 1
  [[ $target == releases/* ]] || return 1
  target=${target#releases/}
  valid_release "$target" || return 1
  printf '%s' "$target"
}
switch_link() {
  ln -s "releases/$2" "$tmp/$1"
  mv -Tf "$tmp/$1" "$root/$1"
}

is_empty_dir() {
  [[ -d "$1" && ! -L "$1" && -z $(find "$1" -mindepth 1 -maxdepth 1 -print -quit) ]]
}

ensure_site_dir() {
  if [[ ! -e "$root" && ! -L "$root" ]]; then
    install -d -m 0755 "$root" "$root/releases" "$root/acme"
    install -m 0644 /dev/null "$root/.kirk-static-deploy-v1"
    printf 'Initialized: %s\n' "$root"
    return 0
  fi
  [[ -d "$root" && ! -L "$root" && $(cd -- "$root" && pwd -P) == "$root" ]] ||
    fail 'Not a real dedicated site directory'
  if [[ ! -e "$root/.kirk-static-deploy-v1" ]]; then
    if is_empty_dir "$root"; then
      install -d -m 0755 "$root/releases" "$root/acme"
      install -m 0644 /dev/null "$root/.kirk-static-deploy-v1"
      printf 'Initialized: %s\n' "$root"
    else
      fail 'Existing non-empty directory is missing .kirk-static-deploy-v1 marker; refusing to touch'
    fi
  fi
  [[ -f "$root/.kirk-static-deploy-v1" && ! -L "$root/.kirk-static-deploy-v1" ]] ||
    fail 'Dedicated site marker invalid'
  [[ -d "$root/releases" && ! -L "$root/releases" ]] || install -d -m 0755 "$root/releases"
  [[ -d "$root/acme" && ! -L "$root/acme" ]] || install -d -m 0755 "$root/acme"
  for name in current previous; do
    [[ ! -e "$root/$name" || -L "$root/$name" ]] || fail "$name is not a symlink"
  done
}

case $op in
  check)
    for cmd in flock mktemp tar mv install; do command -v "$cmd" >/dev/null || fail "Missing $cmd"; done
    if [[ ! -e "$root" && ! -L "$root" ]]; then
      printf 'Initialized: no\n'
      printf 'Current: (none)\n'
      printf 'Previous: (none)\n'
      [[ -n $release ]] && printf 'Exists: no\n'
      exit 0
    fi
    [[ -d "$root" && ! -L "$root" && $(cd -- "$root" && pwd -P) == "$root" ]] ||
      fail 'Not a real dedicated site directory'
    if [[ ! -e "$root/.kirk-static-deploy-v1" ]]; then
      if is_empty_dir "$root"; then
        printf 'Initialized: no\n'
        printf 'Current: (none)\n'
        printf 'Previous: (none)\n'
        [[ -n $release ]] && printf 'Exists: no\n'
        exit 0
      fi
      fail 'Existing non-empty directory is missing .kirk-static-deploy-v1 marker; refusing to touch'
    fi
    [[ -f "$root/.kirk-static-deploy-v1" && ! -L "$root/.kirk-static-deploy-v1" ]] ||
      fail 'Dedicated site marker invalid'
    [[ -w "$root" ]] || fail 'Deployment user cannot write site directory'
    printf 'Initialized: yes\n'
    printf 'Current: %s\n' "$(read_link_id current || printf '(none)')"
    printf 'Previous: %s\n' "$(read_link_id previous || printf '(none)')"
    if [[ -n $release ]]; then
      if valid_release "$release"; then
        printf 'Exists: yes\n'
      else
        printf 'Exists: no\n'
      fi
    fi
    exit 0;;
  upload|activate|rollback) ;;
  *) fail 'Unknown operation';;
esac

ensure_site_dir
[[ ! -L "$root/.deploy.lock" ]] || fail 'Invalid lock file'
exec 9>>"$root/.deploy.lock"
flock -n 9 || fail 'Another deployment is in progress'
tmp=$(mktemp -d "$root/.stage.XXXXXXXX")
trap 'rm -r -- "$tmp"' EXIT
case $op in
  upload)
    valid_id "$release" || fail 'Invalid release ID'
    [[ ! -e "$root/releases/$release" && ! -L "$root/releases/$release" ]] || fail 'Release already exists'
    mkdir -m 755 "$tmp/payload"
    tar -xzf - --no-same-owner --no-same-permissions -C "$tmp/payload"
    for page in index.html en/index.html projects/screenshot/privacy/index.html; do
      [[ -s "$tmp/payload/$page" ]] || fail "Missing artifact: $page"
    done
    [[ -z $(find "$tmp/payload" ! -type f ! -type d -print -quit) ]] || fail 'Unexpected file type'
    find "$tmp/payload" -type d -exec chmod 755 {} +
    find "$tmp/payload" -type f -exec chmod 644 {} +
    mv -T "$tmp/payload" "$root/releases/$release"
    printf 'Uploaded: %s\n' "$release"
    ;;
  activate|rollback)
    if [[ $op == rollback ]]; then
      release=$(read_link_id previous) || fail 'No valid previous release'
    fi
    valid_release "$release" || fail 'Release does not exist or is invalid'
    old=''
    if [[ -L "$root/current" ]]; then
      old=$(read_link_id current) || fail 'Refusing to touch an unexpected current target'
    fi
    if [[ $old == "$release" ]]; then printf 'Already current: %s\n' "$release"; exit 0; fi
    if [[ -n $old ]]; then switch_link previous "$old"; fi
    switch_link current "$release"
    printf 'Current: %s\n' "$release"
    ;;
esac
