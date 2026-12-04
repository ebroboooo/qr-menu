# QR Digital Menu — منيو QR للمطاعم والكافيهات

A demo QR menu for restaurants and cafes: the customer scans the code on the table and gets a fast, mobile-first menu in Arabic (RTL) with an English toggle. The owner edits everything from a dashboard without touching code, and generates the QR image for each table.

**Demo project.** Sample data only ("حوش القهوة" / Hosh Coffee is invented). Food photos are AI-generated stock used as placeholders.

- Live: https://qr-menu-ochre-eight.vercel.app/
- Customer menu: `/`
- Owner dashboard: `/admin/`
- Stack: static HTML/CSS/JS, no build step, no backend. Deployed on Vercel.

## What the owner can edit

From `/admin/`:

- **Items** — add, edit, delete, reorder, set price in EGP, Arabic and English name and description, photo URL or emoji fallback, tags (popular / new / veg / spicy), allergens, and mark an item sold out.
- **Categories** — add, rename, reorder, delete.
- **Restaurant info** — name, tagline, logo emoji, phone, Instagram, hours, address, Wi-Fi line, currency, all in both languages.
- **QR codes** — type a table number, get a QR pointing at `/?table=N`, download PNG or print a table card.

## How data works in this demo

Edits are saved in the browser's `localStorage` (per device), so the dashboard works with no server and no login. The customer page reads the same store and falls back to the bundled sample menu (`assets/js/seed.js`) for first-time visitors. There is an export/import JSON pair in the dashboard, so a menu can be moved between devices by hand.

For production the same UI would write to a database behind a login (one row set per restaurant), which is what makes an edit visible to every customer instantly. That is the honest gap in this demo, and it is labelled inside the dashboard.

## Files

```
index.html               customer menu
admin/index.html         owner dashboard
assets/css/menu.css      customer styles
assets/css/admin.css     dashboard styles
assets/js/seed.js        sample restaurant data + labels
assets/js/store.js       localStorage store, language, formatting helpers
assets/js/menu.js        customer page rendering
assets/js/admin.js       dashboard rendering, CRUD, QR generation
assets/vendor/qrcode.js  qrcode-generator 1.4.4 (MIT) by Kazuhiko Arase
assets/img/*.jpg         480px placeholders
```

## Run locally

```bash
python3 -m http.server 8080
# menu:    http://localhost:8080/
# dashboard: http://localhost:8080/admin/
```

## Deploy

Static site, so Vercel needs no build settings: import the repo, framework preset "Other", output directory `.`.
