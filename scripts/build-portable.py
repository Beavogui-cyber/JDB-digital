from pathlib import Path
import base64
import hashlib
import json
import mimetypes
import re
dist = Path('dist')
assets = dist / 'assets'
def data(path):
    kind = mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    return 'data:' + kind + ';base64,' + base64.b64encode(path.read_bytes()).decode()
css = next(assets.glob('index-*.css')).read_text()
css = re.sub(r'/assets/([\w.-]+\.woff2)', lambda m: data(assets / m[1]), css)
js = next(assets.glob('index-*.js')).read_text()
for chunk in [*assets.glob('scene-*.js'), *assets.glob('browser-*.js')]:
    uri = 'data:text/javascript;base64,' + base64.b64encode(chunk.read_bytes()).decode()
    js = js.replace('./' + chunk.name, uri)
for name in ['hero.webp', 'scene.svg', 'scene-open.svg', 'bissap.webp', 'comptoir-bissap.mp4', 'comptoir-cloche.mp4']:
    js = js.replace('/' + name, data(dist / name))
images = {k: data(dist / f'{k}.webp') for k in ['kellar','minuit']}
js = 'const offlineImages = '+json.dumps(images)+';\n' + re.sub(r'/\$\{([A-Za-z_$][\w$]*)\}\.webp', lambda m: '${offlineImages['+m[1]+']}', js)
dish_images = {path.stem: data(path) for path in (dist / 'plats').glob('*.webp')}
js = 'const offlineDishes = '+json.dumps(dish_images)+';\n' + re.sub(r'`/plats/\$\{(\w+)\}-\$\{(\w+)\+1\}\.webp`', lambda m: ' offlineDishes['+m[1]+'+"-"+('+m[2]+'+1)]', js)
js = js.replace('location.pathname.replace', '(new URLSearchParams(location.search).get("page") || "/").replace')
js += '''
for (const link of document.querySelectorAll('a[href^="/"]')) {
  const route = new URL(link.getAttribute('href'), 'https://offline.invalid');
  const target = new URL(location.href);
  target.search = route.search;
  if (route.pathname !== '/') target.searchParams.set('page', route.pathname);
  target.hash = route.hash;
  link.href = target.href;
}
'''
html = (dist / 'index.html').read_text()
html = re.sub(r'<script type="module"[^>]*></script>', '', html)
html = re.sub(r'<link rel="stylesheet"[^>]*>', '', html)
html = html.replace('/cloche.svg', data(dist / 'cloche.svg'))
# The offline document embeds its scripts and assets instead of loading them from the server.
js = js.replace('</script', '<\\/script')

def csp_hash(value):
    digest = base64.b64encode(hashlib.sha256(value.encode()).digest()).decode()
    return f"'sha256-{digest}'"

offline_policy = '; '.join([
    "default-src 'none'",
    f"script-src {csp_hash(js)} data:",
    f"style-src {csp_hash(css)}",
    "img-src data:",
    "media-src data:",
    "font-src data:",
    "base-uri 'none'",
    "form-action 'none'",
])
html = re.sub(
    r'<meta http-equiv="Content-Security-Policy"[^>]*>',
    f'<meta http-equiv="Content-Security-Policy" content="{offline_policy}">',
    html,
)
html = '\n'.join(line.rstrip() for line in html.splitlines())
html = html.replace('</head>', '<style>' + css + '</style></head>')
html = html.replace('</body>', '<script type="module">' + js + '</script></body>')
destination = Path('telechargements/JDB-Digital.html')
destination.parent.mkdir(parents=True, exist_ok=True)
destination.write_text(html + '\n', encoding='utf-8')
