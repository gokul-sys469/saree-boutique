# Saree boutique website (demo)

Open `index.html`. No build step. Sarees, prices and shop details are samples.

- `shop.js`: shop details, sarees and prices. `strings.js`: every word, in English and Malayalam.
- After any change run `node check.js`.
- `app.js`: the page. `folds.js` and `hairline-kernel.js`: the pile of folded sarees (Hairline).
- `css/style.css`: layout. `css/tokens.css`: every colour, size, corner, shadow and timing.
- `git checkout v1-demo` shows the first version.

## Second demo: `festive/`

A bolder design at `/festive/`, sharing `shop.js` and the saree pictures. Run `node festive/check.js` after a change.

- `strings.js`: words. `items.js`: saree list and language. `app.js`: shop, bag and checkout. `admin.html`, `admin.js`: the add-saree page.
- Payment is simulated. Added sarees are saved only in the browser that added them.

## Change the look

Small change: edit the value in `css/tokens.css`. To keep the theme file in step, edit `design/perle.theme.ts` instead and, in a folder with `@astryxdesign/core` and `@astryxdesign/cli` 0.7.32 installed, run:

    npx astryx theme build perle.theme.ts
    node build-tokens.mjs perle.css node_modules/@astryxdesign/core/dist/astryx.css tokens.css
