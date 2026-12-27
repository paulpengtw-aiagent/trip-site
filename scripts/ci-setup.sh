#!/usr/bin/env bash
# scripts/ci-setup.sh: the pinned tools of this repo's CI.
#   sourced (scripts/ci.sh)            puts the pinned tools on PATH; installs nothing
#   bash scripts/ci-setup.sh install   installs what is missing, into CI_CACHE only
# Node only parses the site's scripts (.bot-ci/site.mjs). Python is the machine's own, 3.11 or newer.
CI_NODE=22.24.0
CI_NODE_SHA256=d97f6cf3dcda8aac8401ffc168b0e6b6debb387a10816752e40e4bc88de33fa2
CI_GITLEAKS=8.30.1   # ci-secrets.sh takes only this version
CI_GITLEAKS_SHA256=551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb
CI_CACHE="${CI_CACHE:-$HOME/.cache/repo-ci}"

ci_node_dir="$CI_CACHE/node-v$CI_NODE-linux-x64"
ci_gitleaks_dir="$CI_CACHE/gitleaks-$CI_GITLEAKS"
export PATH="$ci_gitleaks_dir:$ci_node_dir/bin:$PATH" PYTHONDONTWRITEBYTECODE=1
if [ "${BASH_SOURCE[0]}" != "$0" ]; then return 0; fi

set -euo pipefail
[ "${1:-}" = install ] || { echo "usage: bash scripts/ci-setup.sh install" >&2; exit 2; }
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
mkdir -p "$CI_CACHE"

# fetch URL SHA256 DIR [TAR OPTIONS]: download, check, unpack; DIR appears only when complete.
fetch() {
  local url=$1 sum=$2 dir=$3 tmp; shift 3
  [ -d "$dir" ] && return 0
  tmp="$(mktemp -d "$CI_CACHE/tmp.XXXXXX")"
  curl -fsSL --retry 3 --max-time 180 "$url" -o "$tmp/archive" 2>/dev/null ||   # its error can show the login of a proxy
    { echo "ci-setup: curl ended with $?: $url" >&2; exit 1; }
  echo "$sum  $tmp/archive" | sha256sum -c --quiet -
  mkdir "$tmp/out"; tar -xf "$tmp/archive" -C "$tmp/out" "$@"
  mv -T "$tmp/out" "$dir" 2>/dev/null || [ -d "$dir" ]   # another run may have put it there first
  rm -rf "$tmp"
}

if [ "$(id -u)" = 0 ] && ! { command -v curl && command -v xz && command -v git; } >/dev/null; then
  export DEBIAN_FRONTEND=noninteractive   # root: a throwaway Colab or boat machine
  apt-get update -qq && apt-get install -y -qq curl xz-utils git ca-certificates >/dev/null
fi
fetch "https://github.com/gitleaks/gitleaks/releases/download/v$CI_GITLEAKS/gitleaks_${CI_GITLEAKS}_linux_x64.tar.gz" \
  "$CI_GITLEAKS_SHA256" "$ci_gitleaks_dir"
fetch "https://nodejs.org/dist/v$CI_NODE/node-v$CI_NODE-linux-x64.tar.xz" "$CI_NODE_SHA256" "$ci_node_dir" --strip-components=1
