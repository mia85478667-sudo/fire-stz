# FIRE STZ — Manual-confirmation overlay (v6)

## What it does
- Floating FIRE STZ panel with animated logo.
- Tap the logo for a 3-second animation.
- Displays a clearly labeled DEMO UP/DOWN result and keeps recent demo signals.
- It does NOT read Quotex candles, predict the market, click Quotex controls, or place trades.

The UP/DOWN result is random for interface testing only. Do not use it to make trading decisions.

## Deploy on Vercel
1. Upload `public/overlay.js` to your existing GitHub repo, keeping the `public` folder.
2. Make sure Vercel serves it at `/overlay.js` (if your project uses a `public` folder, it should).
3. Replace `YOUR-VERCEL-DOMAIN` in `BOOKMARKLET.txt` with your deployed domain, e.g. `fire-stz.vercel.app`.
4. Open Quotex, create a browser bookmark, and paste the complete bookmarklet as its URL.
5. Tap the bookmark to load the panel. Then tap the STZ logo to run the 3-second demo animation.

## Safety
This is only a visual demo. Manually verify any market information independently. It does not automate trades.
