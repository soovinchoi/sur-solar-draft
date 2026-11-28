# SUR Solar website (draft)

Static, mobile-first site. No build step needed, so it works straight on GitHub Pages.

## Put it on GitHub Pages
1. Create a new repo (for example `sursolar-draft`).
2. Upload **everything in this folder** (keep `index.html` at the top level) and commit.
3. Go to **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** and save.
4. Wait about a minute. Your link: `https://YOUR-USERNAME.github.io/sursolar-draft/`

## Before launch (search and replace across all .html files)
- `(000) 000-0000` → real phone number
- `+10000000000` → real phone number in tel format, e.g. `+18315551234`
- `hello@sursolar.solutions` → real email
- Delete the line `<meta name="robots" content="noindex, nofollow">` in each page
- Contact form: create a free form endpoint (Formspree, Basin, etc.) and replace `action="#"` in `contact.html` with it

## Files
- `index.html`, `how-it-works.html`, `services.html`, `about.html`, `contact.html`
- `assets/styles.css`: all styling (brand colors at the top in `:root`)
- `assets/site.js`: mobile menu and form checks
- `assets/logo-mark.svg`, `assets/favicon.svg`, `assets/sur-solar-logo.png`
