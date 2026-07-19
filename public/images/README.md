# CanvasVerse image asset contract

`src/data/gallery-data.js` is the single source of truth for every image reference, production filename, detailed creation prompt, and metadata. The temporary deterministic fallbacks in that file are only displayed when the matching local image is absent. This dependency-free project serves the folder at `/public/images`; keep the on-disk filenames unchanged.

To replace a placeholder, generate an image from its manifest prompt and save it at exactly the listed filename under this directory. No code change is required.

Expected asset groups:

- `hero/hero-background.jpg` — generated and saved locally.
- `categories/{category}-cover.jpg` — 15 category covers.
- `artworks/{category}/{category}-01.jpg` through `-05.jpg` — 75 unique works.
- `artists/artist-01.jpg` through `artist-20.jpg` — 20 fictional artist portraits.
- `exhibitions/{slug}.jpg` — 5 exhibition banners.
- `collections/{category}-collection.jpg` — 15 collection covers.

No random image endpoint is used: every fallback is a fixed, curated URL, and every local image reference has a stable filename.
