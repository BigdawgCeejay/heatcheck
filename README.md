# HeatCheck 🔥

**Set the vibe. Keep the heat.**

HeatCheck is a DJ set builder. Tell it what the night needs in plain English, and it pulls matching tracks and orders them so every transition mixes smoothly. Then it exports the set for your DJ software.

> Portfolio demo built by CJ Daniels (i.c.stars). It runs on a 51-track sample library; streaming connections are planned (see Roadmap).

## Features

- **Call Your Shot:** type a request like *"2000s R&B and hip-hop, 90–105 BPM, clean only, 45 minutes"* and get an ordered set. Uses Claude when running as a Claude artifact; uses a built-in keyword parser everywhere else.
- **Filters:** BPM range, genre, Camelot key wheel, vocal/instrumental, clean/explicit, originals/remixes, remixer, artist, decade, streaming service.
- **Clean Mode:** one switch hides explicit tracks everywhere.
- **Still Hot / Heat Drop:** every transition is checked. It's "Still Hot" when BPMs are within 6 (half/double time counts) and keys are neighbors on the Camelot wheel.
- **Fix the Flow:** reorders the set for the smoothest blends.
- **Swap:** suggests 3 tracks that fit a spot better.
- **Mixes well with:** finds tracks that blend with any song.
- **Must-play and do-not-play lists.**
- **Saved sets and filter presets** (stored in your browser).
- **Export:** Rekordbox XML, Traktor NML, M3U (Serato, djay Pro, VirtualDJ), CSV, and a printable tracklist with cue times.

## Run it

No build step. Keep `index.html`, `styles.css` and `app.js` in the same folder and open `index.html` in any browser.

| File | What's in it |
|---|---|
| `index.html` | Page layout: header, Call Your Shot, the Crate, the Set |
| `styles.css` | HeatCheck look: colors, fonts, layout, mobile rules |
| `app.js` | Sample library, mixing logic, filters, set builder, exports |

## Publish free with GitHub Pages

1. Create a new public repository on GitHub (e.g. `heatcheck`).
2. Upload `index.html`, `styles.css`, `app.js`, `README.md` and `LICENSE` (**Add file → Upload files**), then **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose **main** and **/ (root)**, then **Save**.
4. After a minute your site is live at `https://<your-username>.github.io/heatcheck/`.

## How it works

| Piece | What it does |
|---|---|
| Camelot check | Keys mix if they share a number (8A↔8B) or sit one step apart with the same letter (8A↔9A, 12A↔1A). |
| BPM check | Compares straight, half-time and double-time BPM, so 70 and 140 count as a match. |
| Fix the Flow | Greedy path through the set that picks the lowest-cost next track (BPM gap + key clash penalty), trying several openers and keeping the smoothest. |
| Set building | Applies the filters, always includes must-plays, skips do-not-plays, fills to the target length, then runs Fix the Flow. |

## Roadmap

- Connect **TIDAL** first (public developer API with OAuth sign-in), then apply for **Beatport/Beatsource** partner API access and **SoundCloud** API access.
- "Send to…" saves sets straight to those accounts, so they show up inside Rekordbox, Serato, Traktor, djay Pro and VirtualDJ through their built-in streaming support.
- Import a real library from a Rekordbox XML or Traktor NML file.
- Accounts and cloud-saved sets.
- Play history so DJs avoid repeating songs from recent gigs.

## Notes

- BPM and key values in the sample library are approximate and for demo use only.
- Track names belong to their artists and labels; HeatCheck doesn't host or stream audio.

## Built with

HTML, CSS and vanilla JavaScript. Fonts: Big Shoulders Display, Barlow, JetBrains Mono (Google Fonts). Designed and built with help from Claude.
