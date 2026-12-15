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

Both are the families' own studio photographs, so the pair needed matching rather than
rebuilding. In each the father's head measures about 220 px, so they are cropped at 1:1 with
no rescaling — same 900×1240 frame, same head size, same headroom (70 px above the hair),
each centred on the couple. A small replicated strip fills the top edge where the crop ran
past the original, and brightness is nudged just over half way toward the brighter of the two
so neither looks dim beside the other. Nothing else is altered.

The originals are in `assets/`; the crop is reproducible from the measurements above.

## The couple photos

`photos/bride.jpg` is the same portrait the couple's site uses.

`photos/groom.jpg` was cropped out of a screenshot of that site
(`assets/src-groom-solo-screenshot.png`), because the original lives on Google Drive and
this machine had no network access to fetch it. It is therefore **lower resolution than it
should be** — 360x480 upscaled to 600x800. To replace it with the full-size original, download

    https://lh3.googleusercontent.com/d/1YzSHD9-aIMSQbV87FIcb_FpbfxLNMfI6=w1600

and save it over `photos/groom.jpg`, cropped to 3:4. Nothing else needs to change.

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
