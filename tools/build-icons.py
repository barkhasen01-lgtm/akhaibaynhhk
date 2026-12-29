"""Builds the small icon font and fonts/fonts.css from the icons the site really uses.

Run it after adding a new fa-... icon (needs: pip install fonttools brotli, npm pack @fortawesome/fontawesome-free@6.5.1):
    python3 tools/build-icons.py <unpacked fontawesome-free folder> <unpacked @fontsource-variable/inter folder>
"""
import re, subprocess, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
fa, inter = Path(sys.argv[1]), Path(sys.argv[2])
text = ''.join((root / f).read_text('utf-8') for f in (*(f'_src/pages/{p.name}' for p in (root / '_src/pages').glob('*.html')), '_src/layout.html', '404.html', 'js/shop.js', 'js/boiler-3d.js', 'js/hydrant-3d.js'))
used = sorted(set(re.findall(r'\bfa-([a-z0-9-]+)', text)) - {'solid', 'regular'})
css = (fa / 'css/all.css').read_text('utf-8')
codes = {}
for name in used:
    m = re.search(r'\.fa-' + re.escape(name) + r'::before[^{]*\{\s*content: "\\([0-9a-f]+)"', css)
    if not m: sys.exit(f'unknown icon fa-{name}')
    codes[name] = m[1]
def subset(src, out, unicodes):
    subprocess.run([sys.executable, '-m', 'fontTools.subset', str(src), f'--unicodes={unicodes}', '--flavor=woff2', f'--output-file={root / "fonts" / out}'], check=True)
allcodes = ','.join(sorted(set(codes.values())))
subset(fa / 'webfonts/fa-solid-900.woff2', 'icons-solid.woff2', allcodes)
subset(fa / 'webfonts/fa-regular-400.woff2', 'icons-regular.woff2', codes['image'])
subset(inter / 'files/inter-latin-ext-wght-normal.woff2', 'inter-tugrik.woff2', '20AE')
face = lambda fam, file, weight, rng='': f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{weight};font-display:{'block' if 'icons' in file else 'swap'};src:url({file}) format('woff2'){rng and ';unicode-range:' + rng}}}"
out = ['/* Made by tools/build-icons.py. Inter (SIL OFL 1.1) and Font Awesome Free 6.5.1 (icons CC BY 4.0, fonts SIL OFL 1.1). */',
  face('Inter', 'inter-cyrillic.woff2', '100 900', 'U+301,U+400-45F,U+490-491,U+4B0-4B1,U+2116'),
  face('Inter', 'inter-cyrillic-ext.woff2', '100 900', 'U+460-48F,U+492-4AF,U+4B2-52F'),
  face('Inter', 'inter-tugrik.woff2', '100 900', 'U+20AE'),
  face('Inter', 'inter-latin.woff2', '100 900', 'U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215'),
  face('Font Awesome 6 Free', 'icons-regular.woff2', '400'), face('Font Awesome 6 Free', 'icons-solid.woff2', '900'),
  ".fa-solid,.fa-regular{font-family:'Font Awesome 6 Free';font-style:normal;font-variant:normal;line-height:1;text-rendering:auto;display:var(--fa-display,inline-block);-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased}",
  '.fa-solid{font-weight:900}', '.fa-regular{font-weight:400}']
out += [f'.fa-{n}::before{{content:"\\{c}"}}' for n, c in codes.items()]
(root / 'fonts/fonts.css').write_text('\n'.join(out) + '\n', 'utf-8')
print(len(codes), 'icons')
