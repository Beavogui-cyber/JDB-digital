#!/usr/bin/env bash
set -euo pipefail

output="${1:-dist-pages}"
VITE_QUOTE_FORM_URL="${VITE_QUOTE_FORM_URL:-https://formspree.io/f/xpprqyna}" \
VITE_PUBLIC_SITE_URL=https://beavogui-cyber.github.io/JDB-digital/ \
  npm run build -- --base /JDB-digital/ --outDir "$output"

for route in demo/kellar demo/minuit devis prototype; do
  mkdir -p "$output/$route"
  cp "$output/index.html" "$output/$route/index.html"
done
cp "$output/index.html" "$output/404.html"
touch "$output/.nojekyll"
