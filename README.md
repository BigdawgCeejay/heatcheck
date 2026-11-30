# 🔥 HeatCheck

**Set the vibe. Keep the heat.**

HeatCheck is a DJ set builder and a social hub for DJs. It checks whether each song will blend into the next (by Camelot key and BPM), scores the whole set, reorders it with one tap, and saves it as a playlist you can export to Rekordbox, Serato, Traktor, djay Pro or VirtualDJ. DJs can also post tips and clips, find gigs by city, go live, message each other privately, and learn the Camelot wheel.

Built by Cee-Jay Daniels in Chicago. Currently in beta.

## What's in this repo

| Path | What it is |
|---|---|
| `index.html` | The HeatCheck app (single file: HTML, CSS and JavaScript) |
| `landing/` | The landing page with the demo video and screenshots |
| `screenshots/` | Screenshots of the app |

## Features

- **Build a Set:** a 100-song practice crate, transition labels from Blue Flame to Ice Cold, a Heat Score, Fix the Flow, Fill to time, energy arcs, CSV import, and playlist export.
- **Community:** a news feed, a live scoreboard, a Gig Board by city, tip clips, and Go Live.
- **DJ Pages:** a profile page for every DJ, with posts, sets and followers.
- **Messages:** end-to-end encrypted private messages (ECDH P-256 + AES-GCM in the browser), safety codes, unsend and block, plus Crew Chat by city.
- **Learn Camelot:** short lessons, a "Will these two mix?" checker, and a quiz with a Key Master badge.

## Running it

Open `index.html` in a browser. The set builder and Camelot lessons work anywhere.

The Community, DJ Pages and Messages run on claude.ai's artifact storage (`window.claude`), so they only work inside the hosted beta. A standalone version would swap that layer for a backend such as Supabase or Firebase.

## Notes

- BPM and key data for the example songs come from Spotify's audio analysis and may be imperfect. Check keys in your own DJ software.
- Demo mode fills the app with example DJs, posts and gigs. Those people are made up.

![Community feed](screenshots/shot-feed.jpg)
