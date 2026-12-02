#!/usr/bin/env bash
#
# Publish the help center to helpcenter.aeven.io.
#
# Builds the site on this machine and copies the result to pink.aeven.io, where nginx
# serves it straight off disk. There is no process to restart: the next request
# reads the new files.
#
#   ./scripts/deploy.sh
#
# The key defaults to the AWS key for pink in the aeven checkout; override with
# AEVEN_KEY=/path/to/key ./scripts/deploy.sh

set -euo pipefail

KEY="${AEVEN_KEY:-$HOME/Projects/Nodejs/Aeven/aeven/keys/aws/aeven-aws-pink.pem}"
HOST="${AEVEN_HOST:-ubuntu@pink.aeven.io}"
REMOTE="/datadrive/apps/helpcenter/build"

cd "$(dirname "$0")/.."

if [ ! -f "$KEY" ]; then
  echo "No key at $KEY — set AEVEN_KEY to the private key for pink.aeven.io." >&2
  exit 1
fi

echo "Building"
pnpm build

echo "Copying build/ to ${HOST}:${REMOTE}"
# Old hashed bundles stay on the box: Cloudflare keeps page HTML for an hour, and a page
# cached before this deploy still asks for the bundles it was built with.
rsync -az --delete --filter='P /*/assets/**' \
  -e "ssh -i $KEY -o BatchMode=yes -o ConnectTimeout=15" \
  build/ "${HOST}:${REMOTE}/"

echo "Checking https://helpcenter.aeven.io/"
code=$(curl -s -o /dev/null -w '%{http_code}' https://helpcenter.aeven.io/)
echo "  status $code"
[ "$code" = "200" ] || { echo "Deploy finished but the site did not answer 200." >&2; exit 1; }
