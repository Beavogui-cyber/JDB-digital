#!/usr/bin/env bash
set -euo pipefail

output="${1:-dist-pages}"
VITE_PUBLIC_SITE_URL=https://beavogui-cyber.github.io/JDB-digital/ \
  npm run build -- --base /JDB-digital/ --outDir "$output"

menus=$(node --input-type=module -e 'import { restaurants } from "./src/data.js"; console.log(Object.keys(restaurants).map(id => "demo/" + id).join(" "))')
for route in $menus devis prototype; do
  mkdir -p "$output/$route"
  cp "$output/index.html" "$output/$route/index.html"
done
cp "$output/index.html" "$output/404.html"
touch "$output/.nojekyll"
