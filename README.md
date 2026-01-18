# Online Kettlebell Class — Mockup

This workspace contains a minimal static mockup of the landing page described in the PRD and the provided SVG mockup.

Files added:
- `index.html` — single-page mockup built with HTML5 and Materialize CSS
- `styles.css` — small visual overrides
- `main.js` — minimal JS with `WHY:` comments and signup handler
- `mockup.svg` — provided design asset used in the hero

How to view locally:
1. Open `index.html` in your browser (double-click or use a local server).

Optional: serve with a simple Python server:
```bash
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes:
- The Apps Script endpoint URL is configurable in `main.js` via `CONFIG.APPS_SCRIPT_ENDPOINT`.
- All JavaScript functions include a `WHY:` comment describing intent.
