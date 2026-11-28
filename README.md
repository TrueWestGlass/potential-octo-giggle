# Wise Owl Candles: launch guide

This folder is the complete website. It is a single static page, so any web host can serve it as is.

```
index.html     the whole site (styles and scripts included)
favicon.svg    the browser tab icon
img/           your four product photos
```

## Put it online (about 5 minutes)

**Netlify (simplest)**
1. Go to app.netlify.com/drop and sign in.
2. Drag this whole folder onto the page.
3. You get a live link straight away. Under Domain settings you can connect your own domain, for example wiseowlcandles.com.

**Other hosts:** Vercel, Cloudflare Pages, GitHub Pages or a regular web host all work the same way: upload the folder contents so that `index.html` sits at the top level.

## Before you launch: replace the placeholders

These details were written as examples and need your real information. Search `index.html` for the text shown.

| What | Where in index.html |
|---|---|
| Grand 14 oz price ($26 more than Classic) | `add:26` in the `SIZES` line |
| Burn times (about 50 and 80 hours) | `hrs:50` and `hrs:80` in the `SIZES` line |
| Delivery fees ($8 standard, $18 express) | `fee:8` and `fee:18` in the `SHIP` line |
| Studio address, email, phone, pickup hours | search `12 Lantern Lane` |
| Returns within 30 days | search `Returns within 30 days` |
| Gold-edged gift card (only if you offer it) | search `gold-edged` |
| The placeholder note itself, once everything is real | search `placeholders to replace` |

Product names, descriptions, notes and prices for each scent are in the `P` list near the start of the script.

## Two things to connect

**Checkout.** The cart works on the page, but the Checkout button only shows a message. To take payments, connect a store. Common options:
- **Shopify Buy Button** (if you sell on Shopify)
- **Snipcart** (adds checkout to a static site)
- **Stripe Payment Links**

Each one gives you a link or a short snippet to wire to the Checkout button. Search for `checkout` in `index.html` to find it.

**Newsletter.** The Night Letter form checks the email address but does not send it anywhere yet. Connect it to Mailchimp, Klaviyo or a similar service using the form code they give you. Search for `id="letter"`.

## Good to know

- Fonts (Cormorant Garamond, Inter and Courier Prime) load from Google Fonts, so the page needs an internet connection to show them.
- Cart contents are remembered in each visitor's own browser.
- All motion (smoke, flame glow, fades) switches off automatically for visitors who have reduced motion turned on.
- To update a photo, replace the file in `img/` with one of the same name. Square images of about 1000 × 1000 px work best.
