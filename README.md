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

`photos/parents-bride.jpg` is the family's own studio photograph, cropped to a 1200×1240 frame.

`photos/parents-groom.jpg` was **made to match it**. The groom's parents were photographed at
home on their wedding anniversary, against a wall and pink curtains. To sit beside the studio
portrait they were cut out of that photograph (OpenCV GrabCut), colour-graded to the studio's
warmth and brightness, and composited onto the *same gold backdrop*, lifted pixel-for-pixel
from the bride's parents' photograph, with a matching vignette and a soft contact shadow.

It is a real photograph of them, re-staged — nothing was invented or repainted. Look closely
at full size and you can still find a sliver or two of the original room near the hair. At the
size the page shows them, the pair reads as one matched set.

The originals are kept in `assets/` so the work can be redone.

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
