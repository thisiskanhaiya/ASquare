#!/usr/bin/env bash
# Builds the static site and publishes ./out to the gh-pages branch.
# Usage: npm run deploy:pages   (uses the "origin" remote and your git credentials)
set -euo pipefail

REPO_URL="$(git remote get-url origin)"
REPO_NAME="$(basename -s .git "$REPO_URL")"
OWNER="$(basename "$(dirname "$REPO_URL")" | sed 's/.*://')"

export NEXT_PUBLIC_BASE_PATH="${NEXT_PUBLIC_BASE_PATH-/$REPO_NAME}"
export NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://$OWNER.github.io/$REPO_NAME}"

rm -rf out
npx next build
# Without this file GitHub Pages runs Jekyll, which ignores the _next/ folder.
touch out/.nojekyll

cd out
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy site $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push -f "$REPO_URL" gh-pages
rm -rf .git
echo "Published to gh-pages: $NEXT_PUBLIC_SITE_URL"
