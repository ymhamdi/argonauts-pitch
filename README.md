# ARGONAUTS · TSYP14 IEEE IAS Challenge pitch

Interactive web version of the ARGONAUTS pitch deck: **smart & provable trigeneration — waste heat in, cold out, proof attached.**

**Live:** https://ymhamdi.github.io/argonauts-pitch/

14 slides, same text as the slide brief, with motion on the diagrams and two interactive pieces:

- **Slide 05** — click **✕ forged / ✕ altered / ✕ replayed** to send an attack; the gateway rejects it while signed readings keep filling the Merkle tree and anchoring on Hedera.
- **Slide 08** — click the sensor (or press **L**) to cause a leak, click again to dry it. Press **A** for the backup animation of the whole sequence.

## Presenting

| Key | Action |
| --- | --- |
| → / Space / PageDown | next slide (USB clickers work) |
| ← / PageUp | previous slide |
| 7 then Enter | jump to slide 7 |
| F | fullscreen |
| N | speaker notes + timer on the same screen |
| P | presenter window: current + next slide, speaker line, timers (stays in sync with the main window) |
| T / Shift+T | start-pause / reset the timer |
| H | hide the small hints and the progress line |
| ? | help |

`#5` at the end of the URL opens slide 5. Print the page (Ctrl/Cmd+P → Save as PDF) to get one slide per page.

## Editing

- Slide text: `index.html` (one `<section>` per slide).
- Partners (slide 13) and speaker lines: the top of `deck.js`.
- Styles: `deck.css`. Colours follow the brief: `#12355B` for everything, `#D9631E` only for heat, alarms and LIVE, `#9A9A9A` for "others".

No build step and no dependencies; fonts (Archivo, Archivo Black, Space Mono, Instrument Serif — SIL Open Font License) are self-hosted in `assets/fonts`, so the deck also works offline once opened.
