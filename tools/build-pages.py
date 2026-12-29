#!/usr/bin/env python3
"""Puts the pages of the site together.

  _src/layout.html      what every page shares: header, menu, footer, cart, pop-ups
  _src/pages/NAME.html  what is only on that page (title, description and crumb on the first lines)

Run `python3 tools/build-pages.py` after changing anything in _src. It writes NAME.html and sitemap.xml in the
main folder. Do not edit those by hand. Prices, products, phones and shops are in js/shop.js and need no build.
`--check` changes nothing and fails when a page is out of date (the tests use it).
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://akhaibayan.work.gd/'
ORDER = ['index', 'zuuh', 'tsahilgaan-zuuh', 'ten', 'gidrant', 'tootsooluur', 'davuu-tal', 'asuult', 'holboo-barih']
DEPTS = [('zuuh', 'karakan-20', 'Каракан зуух', '80–200 м²'), ('tsahilgaan-zuuh', 'sangay-15-24', 'Цахилгаан зуух', '6–24 кВт'),
         ('ten', 'tenb-p', 'Халаалтын ТЭН', 'Зуухны сэлбэг'), ('gidrant', 'hydrant', 'Гидрант ба багана', '0.5–2.5 м')]
# Old links to parts of the one long page (akhaibayan.work.gd/#products) still work
HOME_SCRIPT = '''
    <script>
        { const to = { products: 'zuuh', electric: 'tsahilgaan-zuuh', ten: 'ten', hydrant: 'gidrant', calculator: 'tootsooluur', advantages: 'davuu-tal', faq: 'asuult', contact: 'holboo-barih' }[location.hash.slice(1)];
          if (to) location.replace(to + '.html'); }
    </script>'''


def others(name):
    tiles = ''.join(f'''                <a class="dept" href="{n}.html">
                    <span class="dept-pic"><img src="images/{img}.webp" alt="" loading="lazy" decoding="async"></span>
                    <span><span class="dept-name">{title}</span><span class="dept-sub">{sub}</span></span>
                </a>
''' for n, img, title, sub in DEPTS if n != name)
    return f'''    <section class="others" aria-labelledby="others-title">
        <div class="wrap">
            <h2 id="others-title">Бусад бүтээгдэхүүн</h2>
            <div class="dept-grid">
{tiles}            </div>
        </div>
    </section>'''


def build():
    layout = (ROOT / '_src/layout.html').read_text('utf8')
    out = {}
    for name in ORDER:
        head, body = (ROOT / f'_src/pages/{name}.html').read_text('utf8').split('\n---\n', 1)
        info = dict(line.split(': ', 1) if ': ' in line else (line.rstrip(':'), '') for line in head.splitlines())
        crumb = info['crumb'].strip()
        if crumb:
            body = f'''    <nav class="crumbs wrap" aria-label="Та энд байна"><a href="index.html">Нүүр</a><span aria-current="page">{crumb}</span></nav>
''' + body
        body = body.replace('    <!-- others -->', others(name))
        page = layout.replace('{{content}}', body.rstrip() + '\n\n')
        # mark this page in the two menus
        page = re.sub(r'(<div id="desktop-nav">.*?</div>|<aside id="mobile-menu-drawer".*?</aside>)',
                      lambda m: m[0].replace(f'<a href="{name}.html"', f'<a href="{name}.html" aria-current="page"'), page, flags=re.S)
        for key, value in {'title': info['title'], 'description': info['description'], 'url': SITE + ('' if name == 'index' else f'{name}.html'),
                           'home-script': HOME_SCRIPT if name == 'index' else ''}.items():
            page = page.replace('{{' + key + '}}', value)
        assert '{{' not in page, name
        out[f'{name}.html'] = page.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Made by tools/build-pages.py from _src: edit there, not here -->', 1)
    urls = ''.join(f'  <url><loc>{SITE}{"" if n == "index" else n + ".html"}</loc></url>\n' for n in ORDER)
    out['sitemap.xml'] = f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n'
    return out


stale = []
for file, text in build().items():
    path = ROOT / file
    if not path.exists() or path.read_text('utf8') != text:
        stale.append(file)
        if '--check' not in sys.argv:
            path.write_text(text, 'utf8')
if '--check' in sys.argv and stale:
    sys.exit('Out of date, run tools/build-pages.py: ' + ', '.join(stale))
print('written: ' + ', '.join(stale) if stale else 'all pages are up to date')
