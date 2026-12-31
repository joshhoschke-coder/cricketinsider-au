#!/usr/bin/env python3
"""Builds the CricketInsider.au website from the CricketInsider.au artifact.

  app/index.raw.html   the artifact's index.html, exactly as served (wrapper and all)
  app/*.json           the artifact's data files (news, results, tests)
Writes the public site into docs/ for GitHub Pages.
"""
import hashlib, os, re, shutil
ROOT = os.path.dirname(os.path.abspath(__file__))
APP, OUT = os.path.join(ROOT, 'app'), os.path.join(ROOT, 'docs')

# words that describe the Instagram tools, which the public site leaves out
SITE_TEXT = [
    (', with Instagram graphics and captions for each day', ''),
]
# the Instagram buttons and panels, and the Reset button, stay on the Claude artifact only
HIDE = '.ig-btn,.ig-panel,.lad-acts,#reset-btn{display:none!important}'

def strip_wrapper(s):
    # the artifact server wraps the page in its own document: keep only the page itself
    i = s.find('<!DOCTYPE html>')
    if i < 0:
        i = s.find('<!doctype html>', 10)
    if i > 0:
        s = s[i:]
        j = s.rfind('</body></html>')
        if j > 0 and s.count('</html>') > 1:
            s = s[:j]
    return s

def main():
    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(OUT)
    page = strip_wrapper(open(os.path.join(APP, 'index.raw.html'), encoding='utf-8').read())
    for a, b in SITE_TEXT:
        page = page.replace(a, b)
    page = re.sub(r'<meta name="claude[^"]*"[^>]*>\s*', '', page)
    head = f'''<meta name="description" content="CricketInsider.au: BBL, Tests and Sheffield Shield fixtures, ladders, results, club squads, signings and news.">
<meta name="theme-color" content="#0A1A2F">
<meta property="og:title" content="CricketInsider.au">
<meta property="og:description" content="BBL, Tests and Sheffield Shield fixtures, ladders, results, squads, signings and news.">
<meta property="og:url" content="https://cricketinsider.au/">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon.svg?v=2" type="image/svg+xml">
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>{HIDE}.site-foot{{max-width:1100px;margin:0 auto;padding:0 0 18px;font:13px/1.5 Inter,system-ui,sans-serif;color:#A9B8CC}}.site-foot a{{color:#F5B800}}.site-upd {{ display: block; margin-bottom: 6px; }} .site-upd .lbl {{ text-transform: uppercase; letter-spacing: .08em; font-weight: 600; font-size: 11.5px; }} .site-upd b {{ color: #F2F5F9; font-weight: 600; font-variant-numeric: tabular-nums; }}.bar > .site-soc{{margin-left:auto}}@media(max-width:1023px){{.app{{padding-bottom:8px!important}}.site-foot{{padding-bottom:calc(110px + env(safe-area-inset-bottom))}}}}</style>
'''
    page = re.sub(r'<title>.*?</title>', '<title>CricketInsider.au · BBL, Tests &amp; Sheffield Shield</title>', page, count=1, flags=re.S)
    page = page.replace('</head>', head + '</head>', 1)
    # "News updated" moves from the header to the footer
    page, n = re.subn(r'\s*<div class="upd"><span class="lbl">News updated</span> <b id="upd-at">.*?</b></div>', '', page, count=1, flags=re.S)
    assert n == 1, 'header News updated not found'
    foot = ('<footer class="site-foot"><span class="site-upd"><span class="lbl">Last updated</span> <b id="upd-at">—</b></span>CricketInsider.au is an independent fan site and isn\'t affiliated with Cricket Australia, '
            'the BBL or its clubs. Follow <a href="https://www.instagram.com/cricketinsider.au/">@cricketinsider.au</a>.</footer>\n')
    # the Insider.au network banner, linking the three Insider websites
    banner = open(os.path.join(ROOT, 'shell', 'insider-banner.html'), encoding='utf-8').read()
    bcss = open(os.path.join(ROOT, 'shell', 'insider-banner.css'), encoding='utf-8').read()
    page = page.replace('</head>', '<style>' + bcss + '</style>\n</head>', 1)
    # inside the page column, just above the menu, so the phone menu stays pinned over it
    k = page.find('<nav class="nav"')
    if k < 0:
        k = page.rfind('</body>')
    page = page[:k] + banner + foot + page[k:]
    # the language selector (Google Translate, loaded only once a visitor picks a language), in the header
    # the Instagram logo link, then the language selector, at the end of the header
    soc = open(os.path.join(ROOT, 'shell', 'socials.html'), encoding='utf-8').read().strip()
    page = page.replace('</head>', '<style>' + open(os.path.join(ROOT, 'shell', 'socials.css'), encoding='utf-8').read() + '</style>\n</head>', 1)
    lang = open(os.path.join(ROOT, 'shell', 'translate.html'), encoding='utf-8').read().strip()
    k = page.find('</header>')
    if k >= 0:
        page = page[:k] + soc + lang + '\n' + page[k:]
    tcss = open(os.path.join(ROOT, 'shell', 'translate.css'), encoding='utf-8').read()
    tjs = open(os.path.join(ROOT, 'shell', 'translate.js'), encoding='utf-8').read()
    page = page.replace('</head>', '<style>' + tcss + '</style>\n</head>', 1)
    k = page.rfind('</body>')
    page = page[:k] + '<script>' + tjs + '</script>\n' + page[k:]
    for n in os.listdir(APP):
        if n.endswith('.json'):
            shutil.copy(os.path.join(APP, n), os.path.join(OUT, n))
    # images for the Instagram posts gallery on the More page
    if os.path.isdir(os.path.join(ROOT, 'ig')):
        shutil.copytree(os.path.join(ROOT, 'ig'), os.path.join(OUT, 'ig'))
    # visitor counts: Cloudflare Web Analytics
    tag = open(os.path.join(ROOT, 'shell', 'analytics.html'), encoding='utf-8').read().strip()
    k = page.rfind('</body>')
    page = page[:k] + tag + '\n' + page[k:]
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(page)
    # the full shield logo, as the tab icon, search icon and phone home-screen icon
    for n in os.listdir(os.path.join(ROOT, 'shell', 'icons')):
        shutil.copy(os.path.join(ROOT, 'shell', 'icons', n), os.path.join(OUT, n))
    open(os.path.join(OUT, 'CNAME'), 'w').write('cricketinsider.au\n')
    open(os.path.join(OUT, '.nojekyll'), 'w').write('')
    print('built', len(os.listdir(OUT)), 'files')

if __name__ == '__main__':
    main()
