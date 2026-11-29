# FIRE QX — Vercel static loader

## Deploy to GitHub + Vercel
1. Extract this ZIP.
2. Create a GitHub repository and upload `index.html` and `loader.js` to its root.
3. In Vercel, choose **Add New → Project**, import that GitHub repository, and deploy.
4. Confirm the deployed URL `https://YOUR-PROJECT.vercel.app/loader.js` opens and displays JavaScript text.

## Android Chrome bookmarklet
Create a bookmark, then edit its URL. Replace `YOUR-PROJECT.vercel.app` with your real Vercel hostname:

```javascript
javascript:(d=>{d.getElementById('fireqx-root')?.remove();let s=d.createElement('script');s.src='https://YOUR-PROJECT.vercel.app/loader.js?'+Date.now();d.head.append(s)})(document)
```

If the bookmarklet is rejected when pasted into the address field, save it as a bookmark first and edit the bookmark URL.

## What this project does
- Injects a draggable FIRE QX floating logo and dark overlay.
- Opens a compact market-lab panel.
- Displays `NO VERIFIED DATA` rather than fabricated indicators.

## Important limitation
This package does **not** connect to Quotex's OTC feed. It does not read broker candles, calculate live indicators, or provide UP/DOWN betting directions. A real data integration requires a documented, authorized candle-data source and validation against the exact OTC instrument. The overlay intentionally does not invent data.

## Files
- `index.html` — simple deployment landing page.
- `loader.js` — bookmarklet-loaded overlay.
