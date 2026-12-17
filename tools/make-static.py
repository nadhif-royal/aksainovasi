#!/usr/bin/env python3
"""Ubah hasil `npm run build` (dist/) menjadi situs statis biasa:
index.html, golden-quill.html, css/style.css, js/*.js, assets/...
Jalankan dari folder proyek:  python3 tools/make-static.py <folder-keluaran> [<folder assets asli>]
"""
import hashlib, os, re, shutil, subprocess, sys
from pathlib import Path
from PIL import Image

proj = Path(__file__).resolve().parent.parent
dist = proj / 'dist'
out = Path(sys.argv[1]); orig_assets = Path(sys.argv[2]) if len(sys.argv) > 2 else None
if out.exists():
    for p in out.iterdir():
        if p.name in ('.git', 'LICENSE'): continue
        shutil.rmtree(p) if p.is_dir() else p.unlink()
out.mkdir(parents=True, exist_ok=True)
for d in ('css', 'js', 'assets/img', 'assets/fonts'): (out / d).mkdir(parents=True, exist_ok=True)

md5 = lambda p: hashlib.md5(Path(p).read_bytes()).hexdigest()
orig = {md5(f): f.name for f in orig_assets.iterdir() if f.is_file()} if orig_assets else {}

# ---- peta berkas /_astro/* ke jalur baru
amap = {}
css_name = None
for f in sorted((dist / '_astro').iterdir()):
    n = f.name
    if n.endswith('.css'):
        css_name = n; amap[n] = 'css/style.css'; continue
    if n.endswith('.js'):
        continue
    if n.endswith(('.woff2', '.woff')):
        if n.endswith('.woff'): continue
        base = re.sub(r'\.[A-Za-z0-9_-]{6,10}\.woff2$', '.woff2', n)
        shutil.copy(f, out / 'assets/fonts' / base); amap[n] = f'assets/fonts/{base}'; continue
    if n.endswith('.webp') or n.endswith('.png'):
        if md5(f) in orig:
            dst = f'assets/{orig[md5(f)]}'
        else:
            base = n.split('.')[0]; w = Image.open(f).width
            dst = f'assets/img/{base}-{w}w{f.suffix}'
        amap[n] = dst
        if not (out / dst).exists(): shutil.copy(f, out / dst)

# ---- CSS: hanya subset huruf Latin, hanya woff2
css = (dist / '_astro' / css_name).read_text()
css = re.sub(r'@font-face\{[^}]*?(?:cyrillic|greek|vietnamese|latin-ext)[^}]*?\}', '', css)
css = re.sub(r',url\(/_astro/[^)]*\.woff\)format\("woff"\)', '', css)
css = re.sub(r'url\(/_astro/([^)]+)\)', lambda m: f'url(../{amap[m.group(1)]})', css)
css = re.sub(r'(\}|\{)(?=[^\n])', lambda m: m.group(0), css)
(out / 'css/style.css').write_text(css.replace('}', '}\n') if '\n' not in css[200:2000] else css)
# font yang tidak terpakai lagi dibuang
for p in (out / 'assets/fonts').iterdir():
    if f'/{p.name}' not in css: p.unlink()

# ---- JS: bundel IIFE yang bisa dibaca
nm = proj / 'node_modules/.bin/rolldown'
for src, name in (('src/scripts/ui.ts', 'main.js'), ('src/scripts/golden-quill.ts', 'golden-quill.js'), ('src/scripts/home.ts', 'home.js')):
    tmp = out / '_tmp'; shutil.rmtree(tmp, ignore_errors=True)
    subprocess.run([str(nm), str(proj / src), '--format', 'iife', '--no-minify', '-d', str(tmp)], check=True, capture_output=True, cwd=proj)
    js = next(tmp.glob('*.js')).read_text()
    (out / 'js' / name).write_text(js); shutil.rmtree(tmp)

# ---- HTML
def fix_html(name, absolute=False):
    h = (dist / name).read_text()
    h = re.sub(r'\s*<script type="module" src="/_astro/[^"]+"></script>', '', h)
    h = re.sub(r'\s*<script type="module">.*?</script>', '', h, flags=re.S) if 'import "/_astro' in h else h
    h = re.sub(r'/_astro/([^"\s,]+)', lambda m: ('/' if absolute else '') + amap.get(m.group(1), m.group(0)), h)
    for f in ('favicon.ico', 'favicon.png', 'apple-touch-icon.png'):
        h = h.replace(f'href="/{f}"', f'href="{"/" if absolute else ""}{f}"')
    pre = '/' if absolute else ''
    # Tautan bersih tanpa .html: Vercel (cleanUrls) langsung melayani tanpa redirect tambahan.
    h = re.sub(r'href="/(golden-quill)(#[^"]*)?"', lambda m: f'href="/golden-quill{m.group(2) or ""}"', h)
    h = re.sub(r'href="/(daftar|guidebook|template|pembayaran)"', lambda m: f'href="/{m.group(1)}"', h)
    scripts = f'    <script src="{pre}js/main.js" defer></script>\n'
    if name == 'golden-quill.html': scripts += f'    <script src="{pre}js/golden-quill.js" defer></script>\n'
    if name == 'index.html': scripts += f'    <script src="{pre}js/home.js" defer></script>\n'
    h = h.replace('</body>', scripts + '  </body>')
    (out / name).write_text(h)

fix_html('index.html'); fix_html('golden-quill.html'); fix_html('404.html', absolute=True)
for n in ('daftar.html', 'guidebook.html', 'template.html', 'pembayaran.html', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'og.jpg', 'og-aksa.jpg', 'favicon.ico', 'favicon.png', 'apple-touch-icon.png'):
    shutil.copy(dist / n, out / n)

# fungsi Vercel (profil juri yang dibuka otomatis saat waktu reveal)
api_src = Path(__file__).resolve().parent.parent / 'api'
if api_src.is_dir():
    shutil.copytree(api_src, out / 'api', dirs_exist_ok=True)

# gambar olahan yang tidak dipakai halaman mana pun dibuang
used = ''.join((out / n).read_text() for n in ('index.html', 'golden-quill.html', '404.html', 'css/style.css'))
for p in (out / 'assets/img').iterdir():
    if p.name not in used: p.unlink()

# berkas asli milik pengguna tetap ada (assets/ asli dipertahankan)
if orig_assets:
    for f in orig_assets.iterdir():
        if f.is_file() and not (out / 'assets' / f.name).exists(): shutil.copy(f, out / 'assets' / f.name)

# vercel.json versi statis
(out / 'vercel.json').write_text('''{
  "cleanUrls": true,
  "trailingSlash": false,
  "redirects": [
    { "source": "/daftar", "destination": "https://s.id/GoldenQuill-Pendaftaran", "permanent": false },
    { "source": "/guidebook", "destination": "https://s.id/GoldenQuill-Guidebook", "permanent": false },
    { "source": "/template", "destination": "https://s.id/GoldenQuill-TemplateEsai", "permanent": false },
    { "source": "/pembayaran", "destination": "https://drive.google.com/drive/folders/1hS-XigZs-65Vd9rGR91bdBs2BVIzCOdV?usp=drive_link", "permanent": false },
    { "source": "/goldenquill", "destination": "/golden-quill", "permanent": true }
  ],
  "headers": [
    { "source": "/assets/fonts/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=2592000" }] },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" }
      ]
    }
  ]
}
''')
print('selesai', sum(1 for _ in out.rglob('*') if _.is_file()), 'berkas')
