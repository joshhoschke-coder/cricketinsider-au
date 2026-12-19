# CricketInsider.au

The public website https://cricketinsider.au, built from the CricketInsider.au dashboard
(a Claude Data dashboard: https://claude.ai/artifact/FJAKymknHbbWMceDfBo7Nq).

- `app/` the dashboard's page files (index.html, style.css, fonts.css, app.js)
- `data/` its datasets: news.json, results.json, tests.json, plus datasets.json
- `blob/` the Inter font files the page links as /_blob/<id>
- `shell/` the website's own files: dash-shim.js (stands in for the dashboard runtime), the banner, translate, analytics, icons

`python3 sync.py prepare|check|apply` brings the dashboard's latest files in and rebuilds `docs/`
(GitHub Pages, custom domain cricketinsider.au). `python3 build.py` rebuilds only.
