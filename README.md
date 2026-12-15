# Stellar Loop

Website for Stellar Loop (@stellarloop) — 100% handmade crochet apparel
and accessories. An online shop with a portfolio feel: Shop, Events,
Archive, About.

Live at https://stellar-loop-6zr.pages.dev/ — Cloudflare Pages deploys
automatically from the `main` branch of lizzylizzy777/stellar-loop.

Home page: a dreamy blurred background in the oranges, purples, pinks,
and cream from the Instagram page. Four blurry color-splotch circles sit
in a straight horizontal line like planets in orbit — the current page is
the large circle in the middle, holding a straight square picture with a
holographic silver border; the neighboring pages are small circles far
out on either side, still showing their square and title but slightly
out of focus, connected by faint curved orbit lines. Click a small
circle (or swipe / use arrow keys) to slide it to the middle; click the
center square to open that page.

## Run it

```sh
npm install
npm run dev      # local preview
npm run build    # production build into dist/
```

## Deploy (GitHub + Cloudflare Pages)

1. Push this folder to a GitHub repository.
2. In Cloudflare, create a Pages project connected to that repository.
3. Build command: `npm run build` · Output directory: `dist`
4. Every push to GitHub then publishes automatically, with preview
   links for branches/pull requests.

## Customize

- **Photos:** drop square images in `public/images/` and set `image`
  and `alt` for each page in `src/data/pages.js`.
- **Font:** the display font is a placeholder (`--font-display` in
  `src/styles/global.css`) until Liz picks the real one.
- **Colors:** palette variables live at the top of
  `src/styles/global.css`; each planet's splotch colors are in
  `src/data/pages.js`.
- **Shop/checkout:** not wired up yet — depends on whether pieces are
  one-of-a-kind, made to order, or stocked in sizes/colors
  (Stripe links vs. Shopify vs. Snipcart).
