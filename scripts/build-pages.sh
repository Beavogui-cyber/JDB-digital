#!/usr/bin/env bash
set -euo pipefail

output="${1:-dist-pages}"
VITE_PUBLIC_SITE_URL=https://beavogui-cyber.github.io/ProjetSiteTrust/ \
  npm run build -- --base /ProjetSiteTrust/ --outDir "$output"

for route in demo/kellar demo/minuit devis prototype; do
  mkdir -p "$output/$route"
  cp "$output/index.html" "$output/$route/index.html"
done
cp "$output/index.html" "$output/404.html"
touch "$output/.nojekyll"
