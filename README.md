# ARGONAUTS · TSYP14 IEEE IAS Challenge pitch

Interactive web version of the ARGONAUTS pitch deck: **smart & provable trigeneration — waste heat in, cold out, proof attached.**

**Live:** https://ymhamdi.github.io/argonauts-pitch/

21 slides (20 + 1 backup for questions), with motion on the diagrams and two interactive pieces.

**Update since the 5 Dec pitch (slides 07–10, plus backup slide 21).** Every number on them is simulated (plant simulator, 24 h runs, 10 random seeds per scenario) and labelled so:

- **07 We tested our own number**: the 5 Dec result re-run on 10 seeds, against the fixed plan and the firmware's thermostat, with a flat tariff and under stress (replaces the old “What we measured”).
- **08 We found a bug and fixed it**: the drive-exchanger model, before/after on 4 metrics.
- **09 Less margin, same safety**: the margin the bug needed is gone; new headline –21.4 % / –16.9 %.
- **10 What is next: the rig**: descaling alarm, live plan-vs-actual, GRU forecaster waiting for rig data.
- **21 Backup · How we work**: test bench, replayable runs, what we tried and dropped.

Interactive pieces:

- **Slide 05** — click **✕ forged / ✕ altered / ✕ replayed** to send an attack; the gateway rejects it while signed readings keep filling the Merkle tree and anchoring on Hedera.
- **Slide 11 (LIVE)** — click the sensor (or press **L**) to cause a leak, click again to dry it. Press **A** for the backup animation of the whole sequence.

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
- Partners (slide 18) and speaker lines: the top of `deck.js`. The full script runs about 7:43; slides 07, 08, 13 and 14 have a Short line in their notes to bring it back near 7:00.
- Styles: `deck.css`. Colours follow the brief: `#12355B` for everything, `#D9631E` only for heat, alarms and LIVE, `#9A9A9A` for "others".

No build step and no dependencies; fonts (Archivo, Archivo Black, Space Mono, Instrument Serif — SIL Open Font License) are self-hosted in `assets/fonts`, so the deck also works offline once opened.
