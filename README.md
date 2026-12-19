# CricketInsider.au website

The public website at https://cricketinsider.au, built from the CricketInsider.au artifact in Claude.

- `app/index.raw.html` the artifact's page, copied unchanged
- `app/news.json`, `app/results.json`, `app/tests.json` the artifact's data files
- `build.py` builds the site into `docs/`, which GitHub Pages serves

The public site leaves off the Instagram graphic and caption buttons and the Reset button, which stay on the artifact.
To update: copy the artifact's files into `app/`, run `python3 build.py`, then commit and push.
