# Updating lot inventory (no developer)

## Static site (current)

| What | Where |
|------|--------|
| Price, acres, address, parcel shape (mapPolygon) | `data/lots.js` |
| Plat background image | `images/plat-map.png` |
| Phone, email, Calendly | edit `index.html` or future `data/site.js` |

After editing `data/lots.js`, refresh the page. Pin positions are percentages on the plat image—nudge `mapX` / `mapY` if a label does not line up with the graphic.

## Next.js (future)

| What | Where |
|------|--------|
| Price, status, acreage, photos | `src/data/lots.ts` |
| Phone, email, Calendly | `src/data/site.ts` |
| Plat background image | `public/plat/plat.png` |
| Lot packet PDF | `public/packet/etienne-lot-packet.pdf` |
| Lot photos | `public/images/lots/lot-{n}/` |

## Status values

Use exactly: `available` | `under-contract` | `sold` (maps to Available / Pending / Sold on the site).

## After you edit (Next.js)

1. Save the file.
2. Push to GitHub if deployed on Vercel.
3. Spot-check **/lots**, **/map**, and one lot page.

## Need help?

Open a Cursor chat: “Update lot A23 price to $X in data/lots.js.”