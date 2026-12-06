#!/usr/bin/env bash
# Sent inline via SSH; no server-side install. Linux GNU utilities required.
set -euo pipefail
root=$1 op=$2 release=${3:-}
fail() { printf '%s\n' "$*" >&2; exit 1; }
[[ $root =~ ^/var/www/[a-zA-Z0-9][a-zA-Z0-9_-]*$ && $(cd -- "$root" && pwd -P) == "$root" ]] ||
  fail 'Not a real dedicated site directory'
[[ -f "$root/.kirk-static-deploy-v1" && ! -L "$root/.kirk-static-deploy-v1" ]] ||
  fail 'Dedicated site marker missing'
[[ -d "$root/releases" && ! -L "$root/releases" ]] || fail 'Invalid releases directory'
for name in current previous; do
  [[ ! -e "$root/$name" || -L "$root/$name" ]] || fail "$name is not a symlink"
done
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
case $op in
  check)
    for cmd in flock mktemp tar mv; do command -v "$cmd" >/dev/null || fail "Missing $cmd"; done
    [[ -w "$root" && -w "$root/releases" ]] || fail 'Deployment user cannot write site directories'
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
[[ $(id -u) != 0 ]] || fail 'Run as the non-root deployment user'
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
