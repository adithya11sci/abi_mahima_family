# திருமண அழைப்பிதழ் — Mahimaa weds Abimanyu · Family Invitation

The family edition of the wedding invitation, for elders and relatives — a companion to
the friends' site at [abi_mahima_weds](https://github.com/adithya11sci/abi_mahima_weds).

Tamil-first, respectful in tone, and built around **both sets of parents**. No polls, no
jokes, no gossip section.

Seven blocks, in order: the opening curtains, the hero with the Thirukkural blessing, the two
families, the couple, the countdown, the three events, the venues, and the closing blessing.

## Running it

There is no build step. It is three files plus images.

```bash
# any static server, e.g.
python -m http.server 8000
# then open http://localhost:8000
```

Deploy by dropping the folder on GitHub Pages, Netlify or Vercel — no framework, no
environment variables, no backend.

## Files

| File | What it holds |
|---|---|
| `index.html` | All the content — names, dates, venues, the family list |
| `styles.css` | The wine / gold / ivory theme, shared with the couple's site |
| `app.js` | Curtain opening, countdown, venue tabs, scroll reveal, share |
| `photos/` | Portraits and the two venue QR codes |
| `assets/` | The untouched source photographs the portraits were made from |

## The two parent portraits

Both are studio photographs, matched by cropping into the same 900x1240 frame with 70px of
headroom above the father's hair and each centred on its couple.

The bride's parents' photo carries a 220px head and is used at native scale. The groom's
parents' photo is framed tighter (270px head), so it is taken at 0.90 -- close enough to pair,
while keeping the whole couple inside 900px. That leaves 52px to fill above and 36px below;
the fill is a replicated edge, blurred, then blended back with an alpha that fades to zero
inside the real photo, because a hard-edged blur left a visible seam.

Originals are in `assets/`.

## The couple photos

Both come from the same shoot, against the same curtain, so they pair without editing.
Their faces measure within 5px of each other (hairline to chin), so neither is rescaled
relative to the other; both are taken at 0.85 and cropped 600x800 with the **eye line at 45%**
of the frame. Aligning eyes rather than hair tops matters here -- his hair is far taller than
hers, and matching hair tops would have pushed his face down the frame.

600x800 is the `.who-img` frame exactly, so `object-fit` never re-crops them.

## Content taken from the printed card

- **Muhurtham** — Monday 1 Feb 2027, 6:00 – 7:20 a.m., Sri Venkatachalapathi Palace, Veppampattu
- **Bridal Entry &amp; Reception** — Sunday 31 Jan 2027, 6:00 p.m. onwards, same venue
- **Reception at Madurai** — Saturday 6 Feb 2027, IMA Hall, Panagal Road, Madurai

> **Note on the Madurai timing.** The printed card gives two different times: the Tamil side
> reads *6:00 p.m. to 9:00 p.m.* and the English side reads *6:30 p.m. onwards*. The page shows
> "6:30 pm onwards (hall open 6:00 – 9:00 pm)". The couple's other site says 5:00 p.m., which
> does not match the card — worth settling on one before sharing either link.

The venue QR codes are generated from the Google Maps links and are checked by decoding them
back; scanning them should land on the right building. Please verify both on a phone anyway.
