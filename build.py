#!/usr/bin/env python3
"""Builds the CricketInsider.au website from the CricketInsider.au dashboard.

  app/       the dashboard's page files (index.html, style.css, fonts.css, app.js)
  data/      the dataset files (news.json, results.json, tests.json) and datasets.json
  blob/      the fonts the page links as /_blob/<id> (Inter)
  shell/     this website's own files: dash-shim.js, d3, the banner, translate, analytics, icons
Writes everything into docs/ for GitHub Pages (custom domain cricketinsider.au).
Run sync.py to bring the dashboard's latest files in first.
"""
import hashlib, json, os, re, shutil
ROOT = os.path.dirname(os.path.abspath(__file__))
APP, DATA, BLOB, SHELL, OUT = (os.path.join(ROOT, d) for d in ('app', 'data', 'blob', 'shell', 'docs'))

# words that describe the Instagram tools, which the public site leaves out
SITE_TEXT = [
    (', with Instagram graphics and captions for each day', ''),
    (', with a post and story graphic for each day', ''),
]
# the Instagram buttons and panels, and the Reset button, stay on the dashboard only
HIDE = '.ig-btn,.ig-panel,.lad-acts,#reset-btn{display:none!important}'

def unblob(t):
    # the dashboard's /_blob/<id> files are served from /blob/<id> here
    return t.replace('\\/_blob\\/', '\\/blob\\/').replace('/_blob/', '/blob/')

def main():
    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(OUT)
    for n in os.listdir(APP):
        if n == 'index.html':
            continue
        src = os.path.join(APP, n)
        text = open(src, encoding='utf-8').read()
        if n.endswith('.js'):
            for a, b in SITE_TEXT:
                text = text.replace(a, b)
            text = '(function () {\n' + text + '\n})();\n'
        elif n.endswith('.css'):
            text = unblob(text)
        open(os.path.join(OUT, n), 'w', encoding='utf-8').write(text)
    for n in ('dash-shim.js', 'd3.min.js', 'd3-LICENSE.txt'):
        shutil.copy(os.path.join(SHELL, n), os.path.join(OUT, n))
    shutil.copytree(DATA, os.path.join(OUT, 'data'))
    if os.path.isdir(BLOB):
        shutil.copytree(BLOB, os.path.join(OUT, 'blob'))

    body = open(os.path.join(APP, 'index.html'), encoding='utf-8').read()
    body = re.sub(r'<meta name="dash-[^"]*"[^>]*>\s*', '', body)
    body = re.sub(r'<link rel="stylesheet" href="[\w.-]+\.css">\s*', '', body)
    body = re.sub(r'<script src="[\w.-]+\.js"></script>\s*', '', body)
    for a, b in SITE_TEXT:
        body = body.replace(a, b)
    body = unblob(body)
    # the Insider.au network banner and the footer, inside the page column just above the menu,
    # so the phone menu stays pinned at the bottom of the screen over them
    banner = open(os.path.join(SHELL, 'insider-banner.html'), encoding='utf-8').read()
    foot = ('<footer class="site-foot">CricketInsider.au is an independent fan site and isn\'t affiliated with Cricket Australia, '
            'the BBL or its clubs. Follow <a href="https://www.instagram.com/cricketinsider.au/">@cricketinsider.au</a>.</footer>\n')
    k = body.find('<nav class="nav"')
    body = body[:k] + banner + foot + body[k:] if k >= 0 else body + banner + foot
    # the language selector (Google Translate, loaded only once a visitor picks a language), in the header
    lang = open(os.path.join(SHELL, 'translate.html'), encoding='utf-8').read().strip()
    k = body.find('</header>')
    if k >= 0:
        body = body[:k] + lang + '\n' + body[k:]
    styles = ''.join(f'<link rel="stylesheet" href="{n}">\n' for n in ('fonts.css', 'style.css') if os.path.exists(os.path.join(APP, n)))
    scripts = ''.join(f'<script src="{n}"></script>\n' for n in sorted(os.listdir(APP)) if n.endswith('.js'))
    bcss = open(os.path.join(SHELL, 'insider-banner.css'), encoding='utf-8').read()
    tcss = open(os.path.join(SHELL, 'translate.css'), encoding='utf-8').read()
    tjs = open(os.path.join(SHELL, 'translate.js'), encoding='utf-8').read()
    page = f'''<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>CricketInsider.au · BBL|16 fixtures, ladder, squads &amp; news</title>
<meta name="description" content="CricketInsider.au: the BBL|16 fixtures, ladder, results, club squads, signings, news and finals history, plus Australia's Test summer.">
<meta name="theme-color" content="#0A1A2F">
<meta property="og:title" content="CricketInsider.au">
<meta property="og:description" content="Big Bash BBL|16 fixtures, ladder, results, squads, signings and news.">
<meta property="og:url" content="https://cricketinsider.au/">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon.svg?v=2" type="image/svg+xml">
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
{styles}<style>html,body{{margin:0;background:#0A1A2F}}{HIDE}.site-foot{{max-width:1100px;margin:0 auto;padding:0 0 18px;font:13px/1.5 Inter,system-ui,sans-serif;color:#A9B8CC}}.site-foot a{{color:#F5B800}}</style>
<style>{bcss}</style>
<style>{tcss}</style>
<script>window.CI_SITE=true;</script>
<script src="d3.min.js"></script>
<script src="dash-shim.js" data-base="data/"></script>
</head>
<body>
<div id="dash-root">
{body}
</div>
{scripts}<script>{tjs}</script>
</body>
</html>
'''
    def stamp(m):
        attr, name = m.group(1), m.group(2)
        p = os.path.join(OUT, name)
        if not os.path.isfile(p):
            return m.group(0)
        h = hashlib.sha256(open(p, 'rb').read()).hexdigest()[:10]
        return f'{attr}="{name}?v={h}"'
    page = re.sub(r'(src|href)="([\w.-]+\.(?:js|css))"', stamp, page)
    # visitor counts: Cloudflare Web Analytics
    tag = open(os.path.join(SHELL, 'analytics.html'), encoding='utf-8').read().strip()
    k = page.rfind('</body>')
    page = page[:k] + tag + '\n' + page[k:]
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(page)
    open(os.path.join(OUT, '404.html'), 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/"><title>CricketInsider.au</title><a href="/">CricketInsider.au</a>\n')
    # the full shield logo, as the tab icon, search icon and phone home-screen icon
    for n in os.listdir(os.path.join(SHELL, 'icons')):
        shutil.copy(os.path.join(SHELL, 'icons', n), os.path.join(OUT, n))
    open(os.path.join(OUT, 'CNAME'), 'w').write('cricketinsider.au\n')
    open(os.path.join(OUT, '.nojekyll'), 'w').write('')
    print('built', len(os.listdir(OUT)), 'files')

if __name__ == '__main__':
    main()
