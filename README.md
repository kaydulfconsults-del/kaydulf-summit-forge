# Kaydulf Summit Forge

Working files for **kaydulfconsults.com** (Kaydulf Consults) and its marketing videos.

## `website/` — the live site

The site runs on a Cloudflare Worker (`kaydulf-site`) that serves files from Workers KV. Every page shares one app script.

- `site/` — the pages as downloaded from the live site (templates; their script is `app.orig.js`).
- `app.js` — the current app script (all pages, styles, Market, Radio, Watch, Shows, Handled…). **Edit this.**
- `app.orig.js` — the script exactly as it appears inside `site/`; `rebuild.sh` swaps it for `app.js`.
- `worker.js` — the Worker (routing, forms, Market/Watch/waitlist endpoints). Its `MANIFEST` is filled in on publish.
- `manifest.json` — live path → KV key list.
- `rebuild.sh` — writes `site2/` (all pages with the new script) and re-renders changed pages with `prerender.js` (uses the site's own `__kdf.render`). Add a page key to `prerender.js` when its content changes.
- `publish.py` — uploads changed files from `site2/` to KV as `f/<sha1>`, updates `MANIFEST`, redeploys the Worker (keeps its secret binding). Needs the Cloudflare token from the environment.
- `shot.js`, `wtest.js` — browser checks/screenshots of the Handled page and waitlist.

Typical change: edit `app.js` → `./rebuild.sh` → check → `python3 publish.py`.

### Handled (product page at `/handled/`)
Name and links live in the `HANDLED` block at the top of the Handled section in `app.js`. `live: false` shows the waitlist; set `live: true` once the two placeholder links (`[HANDLED-SERVER]`, `[HANDLED-WHATSAPP-NUMBER]`) are real. Waitlist sign-ups are stored privately in KV under `hdw/` and emailed via Web3Forms.

## `videos/` — marketing videos
- `handled-promo/` — 37 s vertical promo for Handled: `v.html` (animation), `rend.js` (renders frames to `fr/`), `music.py` (original music + sound effects), and the finished MP4.

## Not stored here
No passwords or tokens. The Cloudflare API token is supplied by the environment at run time. The Web3Forms key and Cloudflare account/namespace IDs that appear in the files are public identifiers, not secrets.
