/* ARGONAUTS · TSYP14 — interactive pitch deck engine
   No dependencies. Keys: → ← Space, digits+Enter, F, N, P, T, H, ?, L/A on the LIVE slide (11). */
(() => {
'use strict';

/* ───────────── content you may need to edit ───────────── */

// Partners slide (18). Only show a logo if that partner agreed to be shown.
// status: 'CONTACTED US' | 'READY TO COLLABORATE' | 'LETTER OF INTENT'
// offer:  e.g. 'pilot site', 'data', 'expertise', 'funding', 'network'
const PARTNERS = [
  // offer + status still to fill in, e.g. offer: 'pilot site', status: 'LETTER OF INTENT'
  { name: 'Warda', offer: '', status: '', logo: 'assets/partners/warda.jpg' },
  { name: 'ADWYA', offer: '', status: '', logo: 'assets/partners/adwya.jpg' },
  { name: 'CETIME', offer: '', status: '', logo: 'assets/partners/cetime.jpg' },
];

// Speaker lines from the slide brief. A / B = the two presenters. t = target seconds.
const NOTES = [
  {who: "B", t: 15, line: "Good morning. We are ARGONAUTS. We turn one factory's waste heat into another factory's cold, and we prove every kilowatt-hour of it."},
  {who: "B", t: 25, line: "One factory throws its heat into the air. Its neighbour pays for electricity to make cold. And when someone claims an energy saving, it is computed, not metered: nobody can check it. That matters now. In Tunisia, about 400 plants use 70 % of industrial energy, and exporters to the EU must now prove their emissions data.", extra: "→ hand over to A"},
  {who: "A", t: 30, line: "The answer is trigeneration. Plant A's hot water, at 75 to 90 degrees, drives an absorption chiller. Heat becomes cold: about 0.7 kWh of cold for every kWh of waste heat, with no extra fuel burned. Both plants meter the same heat, once when it leaves and once when it arrives. And the moment two companies share a meter reading, trust becomes the problem."},
  {who: "A", t: 35, line: "Here is the whole system, and it is real: two edge nodes on this table. The STM32 controls and protects; the ESP32 signs. The plant physics runs in a digital twin, and a Peltier stands in for the chiller. Everything travels on one encrypted bus with one signed message format. The core does five things: measure, sign, verify, optimize, prove. And one rule above all: safety never waits for the network."},
  {who: "A", t: 35, line: "Every reading is signed at the sensor, with a sequence number. The gateway checks the signature, the sequence and the time. [click ✕ forged] So a forged, altered or replayed packet is rejected: zero fake kilowatt-hours accepted. Each period's readings become one fingerprint, anchored on Hedera, a public ledger. A saving is no longer a claim: anyone can check it.", extra: "Leave this slide by 2:20. → hand over to B"},
  {who: "B", t: 30, line: "Proving savings is half the job; making them is the other half. Every five minutes, an MPC planner re-plans the next three hours and never crosses 55 degrees. A digital twin compares what we measure with what physics expects: a half-degree sensor drift is caught in about twelve minutes. And safety is layered, from the planner's limit down to a hardware thermostat at 60 degrees."},
  {who: "B", t: 25, line: "Since our last pitch, we tested our own number. On 5 December we showed one simulated day. Now we run ten, with different random seeds: minus 20.9 % electricity against the fixed plan, and every seed lands between 20.8 and 21. Against the firmware's own thermostat, the system without AI, it is 16.5 %. A flat tariff gives the same 21 %, so it is not a tariff trick. It is simulated, and we say so.", extra: "Short: Since our last pitch we tested our number on ten simulated days: minus 21 % against the fixed plan on every seed, minus 16.5 % against the firmware's own thermostat. · If asked “Isn't the fixed-plan baseline rigged?”: Partly, which is why we also quote minus 16.5 %, and now minus 16.9 %, against the firmware's own thermostat at the same comfort. · 5 Dec slide said –23 %: that was the heater alone; all electricity on the same day was –21 %."},
  {who: "B", t: 20, line: "The test bench also caught a bug. Our model of the drive heat exchanger ignored the exchanger's physics, so every plan was 0.16 kelvin off. We fixed it: the one-hour prediction error fell from 0.74 to 0.01 kelvin, and our Kalman filter is now statistically consistent. Estimation improved in all seven scenarios.", extra: "Short: The bench caught a bug: our exchanger model was 0.16 K off at every step. Fixed: the 1-hour prediction error went from 0.74 to 0.01 K."},
  {who: "B", t: 22, line: "With a correct model, a safety margin that was only hiding the bug became useless. We removed it: half a percent less energy, lower on every seed, with exactly the same safety. Our simulated headline is now minus 21.4 % against the fixed plan, and minus 16.9 % against the thermostat. At STEG's medium-voltage price, that is about 96 dinars a year per rig against the thermostat, simulated.", extra: "HOW THE 96 TND IS COMPUTED (simulated: design rig, 24 h runs, mean of 10 seeds; file edge_ai/results/2026-12-11_upgrade/energy_per_scenario.csv). Baseline: thermostat 5,344.7 Wh/day − AI planner 4,439.2 Wh/day = 905.5 Wh/day. × 365 / 1000 = 330.5 kWh/year. × 0.291 TND/kWh = 96.2 TND/year → ≈ 96. Range over the 7 scenarios: fouling 82.3, ambient +5 K 95.5, priors ×1.3 96.1, baseline 96.2, priors ×0.7 96.2, noise ×2 96.2, ambient −5 K 97.0 → 82 to 97 TND/year. Vs the fixed plan (5,644.7 − 4,439.2 = 1,205.5 Wh/day → 440.0 kWh/year): ≈ 130 TND/year, range 53 to 190. Price: STEG medium voltage, uniform tariff (not time-of-use, not tiered), 291 millimes/kWh excl. VAT (19 %) and the 5 millimes/kWh municipal surtax, effective 1 Oct 2022, steg.com.tn/fr/page/tarifs-moyenne-tension, retrieved 12 Dec 2026. Excludes the power charge (5,000 millimes/kVA/month) and load shifting under STEG's time slots (not simulated). Assumes every day is like the simulated day. · If asked “Only 96 dinars?”: It is one lab-sized rig, and a simulation; a real site's saving scales with its own consumption, which we will measure in the pilot. · If asked “Only 0.5 % more, was it worth it?”: The point is the model. The plan was 0.16 K off at every step, now 0.01 K, so the energy figures can be trusted. · If asked about today's prototype: with its 17 W Peltier the energy gain is about zero; the gain is accuracy: only the AI keeps the cold tank in band, 97.9 % of the time against 0 % for the fixed plan (simulated)."},
  {who: "B", t: 20, line: "What is next. A descaling alarm caught ten of ten simulated fouling cases, with no false alarm. A live plan-versus-actual check will validate our model on the real rig, and our neural forecaster waits for that data. Every number here is a saved run you can replay. It is simulated; the rig is next.", extra: "If asked “It's all simulation, why believe it?”: We don't claim it for hardware. The live plan-vs-actual check exists to validate the model on the rig first. · If asked “Where is the neural network?”: The planner is model-based on purpose, so every number is explainable. The GRU trains in 2 s and waits for real rig data. · Start the demo by 4:15. → hand over to A"},
  {who: "A", t: 90, line: "Industrial sites fear one thing more than fraud: an accident. So let's cause one. Would one of you help us? Just wet your finger and touch this sensor. [red → press L] Red light. The STM32 saw the water and put the plant in SAFE: pump and chiller stopped, in [measured time] seconds. No cloud. No button. Now let's dry it. [green → press L] Back to normal. Nobody pressed a button. Thank you! That is what “safety never waits for the network” means.", extra: "No red light 5 s after the touch: one more touch. Still nothing by 0:40: say “Here is what you would have seen” and press A. Never debug on stage. Leave this slide by 5:45. → hand over to B"},
  {who: "B", t: 20, line: "For a plant manager, it comes down to three things. Money: the heat they throw away becomes the cold they were paying for. Proof: savings an auditor, a fund or an EU buyer can check, which unlocks up to 60 % from the Energy Transition Fund. And safety that never depends on the network.", extra: "Clock past 6:00? Use the short versions on slides 13 and 14."},
  {who: "B", t: 25, line: "The market is concentrated. Out of about 5,000 industrial companies, around 400 large consumers use 70 % of industrial energy, and they are already audited by law. We start with ten sites that have heat to spare and cold to buy, through a three-month pilot on one pipe that only measures and proves.", extra: "Short: About 400 plants use 70 % of industrial energy, and they are audited by law. We start with ten."},
  {who: "B", t: 30, line: "We sell verified savings, not hardware. Our customers are large plants with heat to spare, the neighbours who buy cold, and exporters who must prove their energy data. They pay for an edge kit per pipe and a subscription per verified pipe, and later maybe a share of verified savings. These are working hypotheses: there are no prices yet, the pilot will set them.", extra: "Short: We sell verified savings, not hardware: a kit per pipe plus a subscription per verified pipe. The pilot will set the prices. → hand over to A"},
  {who: "A", t: 20, line: "Today we have a working bench: two edge nodes, a signed chain on Hedera, the planner, the twin and the dashboard. In the next three months we harden it. Then comes a pilot on one real plant pair, in shadow mode: measured savings, not simulated. Our ask is simple: one plant pair for that pilot."},
  {who: "A", t: 20, line: "These plants already run trigeneration or heat recovery. Our prototype mirrors their layout at bench scale; our layer plugs in on top. We are not installed there yet: the pilot is the first step."},
  {who: "A", t: 15, line: "[Point to the message from Pâtes Warda on screen.]"},
  {who: "A", t: 20, line: "And we are not alone. Warda, ADWYA and CETIME came to us after the Makeathon, and they are ready to work with us. [one sentence on what the strongest partner offers] The pilot can start now."},
  {who: "A", t: 5, line: "Thank you. Scan the code to open our live dashboard. We're happy to take your questions."},
  {who: "A", t: 0, line: "Meet the team: Mayssam Hergli, Ons Sassi, Youssef Atig and Youssef El Mhamdi. Leave this slide up during questions."},
  {who: "B", t: 0, line: "Backup for questions: how we test. 7 scenarios × 10 seeds × 3 strategies, every pair on identical conditions. Every number can be replayed: the command and seed are saved next to each result. One change at a time, kept only when the numbers proved it. We also dropped two ideas the numbers didn't support: an end-of-plan cost term (no effect over 70 simulated days) and a solver speed-up (a decision takes at most 1.3 % of its 5-minute slot).", extra: "Jury answers: simulation → we don't claim it for hardware; plan-vs-actual validates the model on the rig first. · Rigged baseline → also –16.5 % / –16.9 % vs the firmware's own thermostat. · Only 0.5 %? → the point is the model: 0.16 K off at every step, now 0.01 K. · Neural network → model-based on purpose, every number explainable; GRU trains in 2 s, waits for rig data."},
];
const WHO = { A: 'Speaker A', B: 'Speaker B' };

// QR code for the live dashboard, https://tables-dispersed-shiftless.ngrok-free.dev (33×33 modules, from QR/QRdashboard.jpg)
const QR_PATH = 'M0 0H7V1H0ZM9 0H10V1H9ZM11 0H12V1H11ZM13 0H14V1H13ZM15 0H16V1H15ZM17 0H18V1H17ZM19 0H20V1H19ZM23 0H24V1H23ZM26 0H33V1H26ZM0 1H1V2H0ZM6 1H7V2H6ZM9 1H10V2H9ZM11 1H12V2H11ZM13 1H17V2H13ZM18 1H19V2H18ZM21 1H22V2H21ZM23 1H25V2H23ZM26 1H27V2H26ZM32 1H33V2H32ZM0 2H1V3H0ZM2 2H5V3H2ZM6 2H7V3H6ZM13 2H14V3H13ZM15 2H16V3H15ZM18 2H20V3H18ZM23 2H24V3H23ZM26 2H27V3H26ZM28 2H31V3H28ZM32 2H33V3H32ZM0 3H1V4H0ZM2 3H5V4H2ZM6 3H7V4H6ZM11 3H12V4H11ZM13 3H21V4H13ZM23 3H24V4H23ZM26 3H27V4H26ZM28 3H31V4H28ZM32 3H33V4H32ZM0 4H1V5H0ZM2 4H5V5H2ZM6 4H7V5H6ZM10 4H11V5H10ZM12 4H15V5H12ZM18 4H21V5H18ZM23 4H24V5H23ZM26 4H27V5H26ZM28 4H31V5H28ZM32 4H33V5H32ZM0 5H1V6H0ZM6 5H7V6H6ZM8 5H14V6H8ZM15 5H18V6H15ZM19 5H20V6H19ZM24 5H25V6H24ZM26 5H27V6H26ZM32 5H33V6H32ZM0 6H7V7H0ZM8 6H9V7H8ZM10 6H11V7H10ZM12 6H13V7H12ZM14 6H15V7H14ZM16 6H17V7H16ZM18 6H19V7H18ZM20 6H21V7H20ZM22 6H23V7H22ZM24 6H25V7H24ZM26 6H33V7H26ZM9 7H12V8H9ZM15 7H19V8H15ZM21 7H22V8H21ZM23 7H25V8H23ZM0 8H1V9H0ZM3 8H4V9H3ZM5 8H7V9H5ZM8 8H9V9H8ZM13 8H15V9H13ZM16 8H17V9H16ZM20 8H26V9H20ZM27 8H28V9H27ZM1 9H5V10H1ZM7 9H8V10H7ZM9 9H12V10H9ZM13 9H14V10H13ZM16 9H18V10H16ZM20 9H21V10H20ZM24 9H28V10H24ZM32 9H33V10H32ZM1 10H2V11H1ZM3 10H5V11H3ZM6 10H10V11H6ZM13 10H15V11H13ZM16 10H17V11H16ZM18 10H20V11H18ZM21 10H23V11H21ZM24 10H25V11H24ZM27 10H29V11H27ZM30 10H31V11H30ZM32 10H33V11H32ZM2 11H3V12H2ZM4 11H6V12H4ZM7 11H8V12H7ZM9 11H11V12H9ZM12 11H14V12H12ZM15 11H16V12H15ZM18 11H20V12H18ZM21 11H22V12H21ZM24 11H25V12H24ZM28 11H30V12H28ZM3 12H5V13H3ZM6 12H7V13H6ZM8 12H10V13H8ZM12 12H13V13H12ZM14 12H17V13H14ZM18 12H19V13H18ZM20 12H22V13H20ZM23 12H27V13H23ZM29 12H30V13H29ZM32 12H33V13H32ZM0 13H1V14H0ZM2 13H3V14H2ZM7 13H13V14H7ZM14 13H16V14H14ZM17 13H19V14H17ZM20 13H21V14H20ZM22 13H23V14H22ZM24 13H25V14H24ZM26 13H27V14H26ZM28 13H30V14H28ZM31 13H33V14H31ZM0 14H1V15H0ZM2 14H3V15H2ZM4 14H13V15H4ZM15 14H18V15H15ZM19 14H20V15H19ZM23 14H27V15H23ZM31 14H32V15H31ZM1 15H2V16H1ZM8 15H10V16H8ZM16 15H19V16H16ZM20 15H23V16H20ZM26 15H28V16H26ZM29 15H30V16H29ZM31 15H32V16H31ZM0 16H4V17H0ZM5 16H9V17H5ZM10 16H14V17H10ZM15 16H16V17H15ZM17 16H18V17H17ZM20 16H23V17H20ZM24 16H25V17H24ZM26 16H27V17H26ZM28 16H29V17H28ZM31 16H32V17H31ZM1 17H3V18H1ZM5 17H6V18H5ZM7 17H8V18H7ZM9 17H11V18H9ZM12 17H13V18H12ZM16 17H18V18H16ZM21 17H22V18H21ZM23 17H25V18H23ZM27 17H28V18H27ZM29 17H30V18H29ZM6 18H8V19H6ZM13 18H14V19H13ZM16 18H18V19H16ZM20 18H21V19H20ZM24 18H25V19H24ZM30 18H33V19H30ZM0 19H4V20H0ZM5 19H6V20H5ZM7 19H8V20H7ZM10 19H14V20H10ZM15 19H17V20H15ZM21 19H23V20H21ZM25 19H28V20H25ZM31 19H32V20H31ZM0 20H2V21H0ZM3 20H4V21H3ZM6 20H10V21H6ZM11 20H13V21H11ZM14 20H16V21H14ZM17 20H18V21H17ZM21 20H22V21H21ZM23 20H24V21H23ZM27 20H28V21H27ZM31 20H32V21H31ZM1 21H2V22H1ZM5 21H6V22H5ZM7 21H9V22H7ZM10 21H11V22H10ZM12 21H14V22H12ZM15 21H16V22H15ZM17 21H18V22H17ZM19 21H20V22H19ZM21 21H22V22H21ZM24 21H27V22H24ZM30 21H33V22H30ZM0 22H2V23H0ZM5 22H7V23H5ZM13 22H14V23H13ZM16 22H17V23H16ZM19 22H21V23H19ZM22 22H23V23H22ZM24 22H25V23H24ZM26 22H29V23H26ZM32 22H33V23H32ZM1 23H3V24H1ZM4 23H5V24H4ZM7 23H8V24H7ZM9 23H10V24H9ZM11 23H14V24H11ZM15 23H16V24H15ZM19 23H22V24H19ZM23 23H27V24H23ZM29 23H30V24H29ZM32 23H33V24H32ZM0 24H1V25H0ZM5 24H8V25H5ZM12 24H13V25H12ZM16 24H19V25H16ZM21 24H22V25H21ZM24 24H29V25H24ZM32 24H33V25H32ZM8 25H10V26H8ZM14 25H15V26H14ZM17 25H18V26H17ZM19 25H25V26H19ZM28 25H30V26H28ZM32 25H33V26H32ZM0 26H7V27H0ZM9 26H12V27H9ZM13 26H14V27H13ZM17 26H19V27H17ZM20 26H21V27H20ZM24 26H25V27H24ZM26 26H27V27H26ZM28 26H32V27H28ZM0 27H1V28H0ZM6 27H7V28H6ZM8 27H9V28H8ZM14 27H15V28H14ZM17 27H19V28H17ZM21 27H23V28H21ZM24 27H25V28H24ZM28 27H29V28H28ZM31 27H32V28H31ZM0 28H1V29H0ZM2 28H5V29H2ZM6 28H7V29H6ZM9 28H11V29H9ZM12 28H13V29H12ZM18 28H23V29H18ZM24 28H30V29H24ZM0 29H1V30H0ZM2 29H5V30H2ZM6 29H7V30H6ZM8 29H9V30H8ZM10 29H11V30H10ZM13 29H21V30H13ZM22 29H24V30H22ZM26 29H27V30H26ZM28 29H31V30H28ZM0 30H1V31H0ZM2 30H5V31H2ZM6 30H7V31H6ZM9 30H10V31H9ZM12 30H14V31H12ZM15 30H17V31H15ZM20 30H21V31H20ZM22 30H23V31H22ZM24 30H25V31H24ZM28 30H29V31H28ZM32 30H33V31H32ZM0 31H1V32H0ZM6 31H7V32H6ZM9 31H11V32H9ZM13 31H15V32H13ZM17 31H22V32H17ZM23 31H27V32H23ZM0 32H7V33H0ZM8 32H9V33H8ZM11 32H12V33H11ZM15 32H16V33H15ZM20 32H22V33H20ZM24 32H26V33H24ZM28 32H30V33H28ZM31 32H32V33H31Z';

/* ───────────── basics ───────────── */
const W = 1920, H = 1080;
const NAVY = '#12355B', ORANGE = '#D9631E', GREY = '#9A9A9A', BG = '#F1F1EF', TINT = '#DCE2E9', SOFT = '#D4D6D8';
const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => [...r.querySelectorAll(s)];
const SVGNS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};
const params = new URLSearchParams(location.search);
const EMBED = params.has('embed');
const OFFSET = parseInt(params.get('offset') || '0', 10) || 0;
const PRESENTER = params.has('presenter');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeOut = x => 1 - Math.pow(1 - x, 3);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const fmtTime = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* One loop per active slide: rAF callbacks + timers, all cancelled when the slide is left. */
class Loop {
  constructor() { this.fns = new Set(); this.raf = 0; this.timers = new Set(); this.dead = false; }
  add(fn) { this.fns.add(fn); if (!this.raf) this._run(); return fn; }
  remove(fn) { this.fns.delete(fn); }
  _run() {
    const tick = t => {
      if (this.dead) return;
      for (const f of [...this.fns]) f(t);
      this.raf = this.fns.size ? requestAnimationFrame(tick) : 0;
    };
    this.raf = requestAnimationFrame(tick);
  }
  after(ms, fn) { if (this.dead) return; const h = setTimeout(() => { this.timers.delete(h); if (!this.dead) fn(); }, ms); this.timers.add(h); return h; }
  every(ms, fn) { if (this.dead) return; const h = setInterval(() => { if (!this.dead) fn(); }, ms); this.timers.add(h); return h; }
  stop() { this.dead = true; cancelAnimationFrame(this.raf); this.fns.clear(); for (const h of this.timers) { clearTimeout(h); clearInterval(h); } this.timers.clear(); }
}

/* Polyline mover for SVG packets. */
function poly(pts) {
  const segs = []; let L = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const l = Math.hypot(x1 - x0, y1 - y0);
    segs.push({ x0, y0, x1, y1, l, s: L }); L += l;
  }
  return {
    L,
    at(d) {
      d = clamp(d, 0, L);
      for (const s of segs) if (d <= s.s + s.l) { const f = s.l ? (d - s.s) / s.l : 0; return [s.x0 + (s.x1 - s.x0) * f, s.y0 + (s.y1 - s.y0) * f]; }
      const s = segs[segs.length - 1]; return [s.x1, s.y1];
    }
  };
}
class Movers {
  constructor(loop) { this.list = []; this.last = 0; loop.add(t => this.tick(t)); }
  add(el, pts, o = {}) {
    const m = { el, p: poly(pts), d: 0, speed: o.speed || 600, hold: o.hold || 0, onDone: o.onDone, onProgress: o.onProgress };
    this.list.push(m); this.place(m); return m;
  }
  place(m) { const [x, y] = m.p.at(m.d); m.el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }
  tick(t) {
    const dt = this.last ? Math.min(0.05, (t - this.last) / 1000) : 0; this.last = t;
    for (const m of [...this.list]) {
      if (m.hold > 0) { m.hold -= dt; continue; }
      m.d += m.speed * dt; if (m.onProgress) m.onProgress(m); this.place(m);
      if (m.d >= m.p.L) { this.list.splice(this.list.indexOf(m), 1); if (m.onDone) m.onDone(m); }
    }
  }
}

/* Count-up for [data-to] numbers; the final text is always the original text. */
function countUp(el, loop) {
  const final = el.dataset.final || (el.dataset.final = el.textContent);
  if (REDUCED) { el.textContent = final; return; }
  const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
  const pre = el.dataset.pre || '', suf = el.dataset.suf || '', sep = !!el.dataset.sep;
  const delay = parseFloat(el.dataset.delay || '0.2') * 1000, dur = parseFloat(el.dataset.dur || '1.2') * 1000;
  const fmt = v => pre + (sep ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec)) + suf;
  el.textContent = fmt(0);
  let t0 = 0;
  const fn = loop.add(t => {
    if (!t0) t0 = t + delay;
    const p = clamp((t - t0) / dur);
    if (t < t0) return;
    el.textContent = p >= 1 ? final : fmt(+(to * easeOut(p)).toFixed(dec));
    if (p >= 1) loop.remove(fn);
  });
}

/* ───────────── deck core ───────────── */
const stage = qs('#stage');
const slides = qsa('.slide', stage);
const N = slides.length;
const MOD = {};
let cur = -1, loop = null;
const ID = Math.random().toString(36).slice(2);
let chan = null;
try { chan = new BroadcastChannel('argonauts-deck'); } catch (e) { chan = null; }
const send = msg => { try { chan && chan.postMessage({ ...msg, from: ID }); } catch (e) {} };

function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  stage.style.transform = `translate(-50%,-50%) scale(${s})`;
}

function go(n, { broadcast = true } = {}) {
  n = clamp(n, 0, N - 1);
  if (n === cur) return;
  if (cur >= 0) {
    const prev = slides[cur];
    prev.classList.remove('active', 'play');
    if (loop) loop.stop(); loop = null;
    const pm = MOD[prev.id]; if (pm && pm.stop) pm.stop(prev);
  }
  cur = n;
  const el = slides[n];
  el.classList.add('active');
  void el.offsetWidth;            // restart CSS entry animations
  el.classList.add('play');
  loop = new Loop();
  qsa('[data-to]', el).forEach(c => countUp(c, loop));
  const m = MOD[el.id];
  if (m && m.start && !REDUCED) m.start(el, loop);
  if (!EMBED && !PRESENTER) history.replaceState(null, '', '#' + (n + 1));
  updateUI();
  if (broadcast && !EMBED) send({ type: 'goto', n });
  if (timer.armed && !timer.running && n > 0) timer.start();
  timer.slideStart = performance.now();
}

/* Actions inside slides (leak demo, attacks, focus…) are mirrored to the other windows. */
function act(slideId, action, arg, remote = false) {
  const m = MOD[slideId];
  if (m && m.act && slides[cur] && slides[cur].id === slideId) m.act(action, arg);
  if (!remote && OFFSET === 0) send({ type: 'act', slideId, action, arg });
}

/* ───────────── timer + notes ───────────── */
const BUDGET = 420; // 7:00 slot; the full script runs 7:43 since the 5 Dec update slides (07–10) were added; the Short lines bring it back near 7:00
const timer = {
  armed: true, running: false, acc: 0, t0: 0, slideStart: performance.now(),
  start() { if (this.running) return; this.running = true; this.t0 = performance.now(); },
  pause() { if (!this.running) return; this.acc += performance.now() - this.t0; this.running = false; },
  toggle() { this.armed = true; this.running ? this.pause() : this.start(); },
  reset() { this.running = false; this.acc = 0; this.slideStart = performance.now(); },
  total() { return (this.acc + (this.running ? performance.now() - this.t0 : 0)) / 1000; },
};
const notesEl = qs('#notes');
function renderNotes() {
  if (notesEl.hidden || cur < 0) return;
  const nt = NOTES[cur] || {};
  const onSlide = (performance.now() - timer.slideStart) / 1000;
  const over = nt.t && onSlide > nt.t;
  qs('.meta', notesEl).innerHTML =
    `<span>${String(cur + 1).padStart(2, '0')} / ${N}</span><span>${WHO[nt.who] || ''}</span>` +
    `<span class="${over ? 'over' : ''}">THIS SLIDE ${fmtTime(onSlide)} / ${fmtTime(nt.t || 0)}</span>` +
    `<span class="${timer.total() > BUDGET ? 'over' : ''}">TOTAL ${fmtTime(timer.total())} / ${fmtTime(BUDGET)}${timer.running ? '' : ' (T to start)'}</span>`;
  qs('.line', notesEl).textContent = nt.line || '';
  qs('.extra', notesEl).textContent = nt.extra || '';
}
setInterval(renderNotes, 500);

function updateUI() {
  qs('#progress i').style.width = ((cur + 1) / N * 100) + '%';
  const c = qs('#nav .count'); if (c) c.textContent = String(cur + 1).padStart(2, '0') + ' / ' + N;
  renderNotes();
}

/* ───────────── input ───────────── */
let numBuf = '', numT = 0;
function toggleFS() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.();
}
function openPresenter() {
  const url = location.pathname + '?presenter=1';
  window.open(url, 'argonauts-presenter', 'width=1280,height=800');
  timer.armed = true;
}
function toggleNotes() { notesEl.hidden = !notesEl.hidden; renderNotes(); }
function toggleHelp(force) { const h = qs('#help'); h.hidden = force !== undefined ? !force : !h.hidden; }

function onKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  const help = qs('#help');
  if (!help.hidden && (k === 'Escape' || k === '?')) { toggleHelp(false); return; }
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k)) { e.preventDefault(); go(cur + 1); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(cur - 1); }
  else if (k === 'Home') go(0);
  else if (k === 'End') go(N - 1);
  else if (/^[0-9]$/.test(k)) { numBuf += k; clearTimeout(numT); numT = setTimeout(() => (numBuf = ''), 1600); }
  else if (k === 'Enter' && numBuf) { go(parseInt(numBuf, 10) - 1); numBuf = ''; }
  else if (k === 'f' || k === 'F') toggleFS();
  else if (k === 'n' || k === 'N' || k === 's' || k === 'S') toggleNotes();
  else if (k === 'p' || k === 'P') openPresenter();
  else if (k === 't') { timer.toggle(); renderNotes(); }
  else if (k === 'T') { timer.reset(); renderNotes(); }
  else if (k === 'h' || k === 'H') document.body.classList.toggle('clean');
  else if (k === '?') toggleHelp();
  else if (k === 'Escape') { notesEl.hidden = true; }
  else {
    const m = MOD[slides[cur].id];
    const a = m && m.keys && m.keys[k.toLowerCase()];
    if (a) act(slides[cur].id, a);
  }
}

function initInput() {
  addEventListener('keydown', onKey);
  addEventListener('resize', fit);
  addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (n) go(n - 1); });
  qs('#nav').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const c = b.dataset.cmd;
    if (c === 'prev') go(cur - 1); else if (c === 'next') go(cur + 1);
    else if (c === 'notes') toggleNotes(); else if (c === 'presenter') openPresenter();
    else if (c === 'fs') toggleFS(); else if (c === 'help') toggleHelp();
    b.blur();
  });
  qs('#help').addEventListener('click', () => toggleHelp(false));
  // show controls while the mouse moves; hide the cursor when idle
  let idleT = 0;
  addEventListener('mousemove', () => {
    document.body.classList.add('show-ui'); document.body.classList.remove('idle');
    clearTimeout(idleT); idleT = setTimeout(() => { document.body.classList.remove('show-ui'); document.body.classList.add('idle'); }, 2200);
  });
  // swipe
  let sx = null, sy = null;
  addEventListener('touchstart', e => { if (e.target.closest('button,a,.pad,.cell,.step')) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
    sx = null;
  }, { passive: true });
}

/* ───────────── presenter window ───────────── */
function initPresenter() {
  document.body.classList.add('presenter');
  document.title = 'Presenter · ARGONAUTS';
  const base = location.pathname;
  const pv = document.createElement('div');
  pv.id = 'pv';
  pv.innerHTML = `
    <div><div class="k">NOW</div><div class="frame"><iframe src="${base}?embed=1" title="Current slide"></iframe></div></div>
    <div class="side">
      <div><div class="k">NEXT</div><div class="frame"><iframe src="${base}?embed=1&offset=1" title="Next slide"></iframe></div></div>
      <div><div class="k">THIS SLIDE</div><div class="clock" id="pv-slide">0:00</div></div>
      <div><div class="k">TOTAL</div><div class="clock" id="pv-total">0:00</div></div>
      <div class="btns"><button data-c="prev">‹ PREV</button><button data-c="next">NEXT ›</button><button data-c="t">START / PAUSE (T)</button><button data-c="reset">RESET</button><button data-c="leak">LEAK DEMO (L)</button><button data-c="auto">BACKUP ANIM (A)</button></div>
    </div>
    <div class="notes"><div class="who" id="pv-who"></div><div id="pv-line"></div><div class="extra" id="pv-extra"></div></div>`;
  document.body.appendChild(pv);
  let n = 0;
  const show = () => {
    const nt = NOTES[n] || {};
    qs('#pv-who').textContent = `${String(n + 1).padStart(2, '0')} / ${N} · ${slides[n].dataset.title} · ${WHO[nt.who] || ''} · ${fmtTime(nt.t || 0)}`;
    qs('#pv-line').textContent = nt.line || '';
    qs('#pv-extra').textContent = nt.extra || '';
  };
  const goto = (m, b = true) => { m = clamp(m, 0, N - 1); if (m !== n) timer.slideStart = performance.now(); if (m > 0 && !timer.running && timer.acc === 0) timer.start(); n = m; show(); if (b) send({ type: 'goto', n }); };
  chan && chan.addEventListener('message', e => { if (e.data.type === 'goto') goto(e.data.n, false); });
  send({ type: 'hello' });
  timer.slideStart = performance.now();
  setInterval(() => {
    const nt = NOTES[n] || {};
    const s = (performance.now() - timer.slideStart) / 1000;
    const a = qs('#pv-slide'), b = qs('#pv-total');
    a.innerHTML = `${fmtTime(s)}<small>/ ${fmtTime(nt.t || 0)}</small>`; a.classList.toggle('orange', s > (nt.t || 1e9));
    b.innerHTML = `${fmtTime(timer.total())}<small>/ ${fmtTime(BUDGET)}${timer.running ? '' : ' · paused'}</small>`; b.classList.toggle('orange', timer.total() > BUDGET);
  }, 250);
  const leakAct = a => send({ type: 'act', slideId: 's8', action: a });
  pv.querySelector('.btns').addEventListener('click', e => {
    const c = e.target.dataset.c;
    if (c === 'prev') goto(n - 1); else if (c === 'next') goto(n + 1);
    else if (c === 't') timer.toggle(); else if (c === 'reset') timer.reset();
    else if (c === 'leak') leakAct('toggle'); else if (c === 'auto') leakAct('auto');
  });
  addEventListener('keydown', e => {
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k)) { e.preventDefault(); goto(n + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); goto(n - 1); }
    else if (k === 't') timer.toggle(); else if (k === 'T') timer.reset();
    else if (k === 'l' || k === 'L') leakAct('toggle'); else if (k === 'a' || k === 'A') leakAct('auto');
  });
  show();
}

/* ───────────────────────── slide modules ───────────────────────── */

/* 04 · packets over the bus, steps light up in turn */
MOD.s4 = {
  init(el) {
    this.el = el; this.pinned = null;
    qsa('.step', el).forEach(s => s.addEventListener('click', () => act('s4', 'pin', +s.dataset.k)));
  },
  act(a, k) {
    if (a !== 'pin') return;
    this.pinned = this.pinned === k ? null : k;
    qsa('.step', this.el).forEach((s, i) => s.classList.toggle('on', this.pinned !== null && i === k));
  },
  start(el, loop) {
    const layer = qs('.pk-layer', el); layer.innerHTML = '';
    const mv = new Movers(loop);
    const R = {
      in: [[380, 261], [487, 261], [487, 270], [600, 270]],
      dash: [[600, 270], [487, 270], [487, 371], [380, 371]],
      hed: [[600, 270], [487, 270], [487, 481], [380, 481]],
      heat: [[380, 41], [487, 41], [487, 261], [380, 261]],
      cold: [[380, 151], [487, 151], [487, 261], [380, 261]],
    };
    const mk = type => {
      const g = svgEl('g', {}, layer);
      if (type === 'in') { svgEl('rect', { x: -8, y: -8, width: 16, height: 16, fill: NAVY }, g); svgEl('circle', { r: 3, fill: BG }, g); }
      else if (type === 'hed') svgEl('rect', { x: -7, y: -7, width: 14, height: 14, fill: NAVY, transform: 'rotate(45)' }, g);
      else if (type === 'dash') svgEl('circle', { r: 7, fill: NAVY }, g);
      else svgEl('circle', { r: 6, fill: BG, stroke: NAVY, 'stroke-width': 2.5 }, g);
      return g;
    };
    const pattern = ['heat', 'in', 'cold', 'in', 'dash', 'in', 'hed'];
    let k = 0;
    loop.after(900, () => loop.every(560, () => {
      const type = pattern[k++ % pattern.length];
      const g = mk(type);
      mv.add(g, R[type], { speed: 540, onDone: () => g.remove() });
    }));
    const steps = qsa('.step', el); let si = -1;
    const cycle = () => { if (this.pinned !== null) return; si = (si + 1) % 5; steps.forEach((s, i) => s.classList.toggle('on', i === si)); };
    loop.after(1200, () => { cycle(); loop.every(1500, cycle); });
  },
  stop(el) { qs('.pk-layer', el).innerHTML = ''; qsa('.step', el).forEach(s => s.classList.remove('on')); this.pinned = null; },
};

/* 05 · signed readings, gateway, Merkle tree, Hedera ledger, attacks */
MOD.s5 = {
  init(el) {
    this.el = el;
    qsa('.rej button', el).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); act('s5', 'attack', b.dataset.atk); b.blur(); }));
    this.resetLedger();
  },
  resetLedger() {
    this.chain = qs('.chain', this.el); this.chain.innerHTML = ''; this.count = 0;
    this.chain.style.transition = 'none';
    for (let j = 0; j < 3; j++) this.addBlock(false);
    void this.chain.getBoundingClientRect();
    this.chain.style.transition = 'transform .6s cubic-bezier(.2,.7,.2,1)';
  },
  addBlock(anim) {
    const n = this.count++, x = 1430 + 46 * n;
    if (n > 0) svgEl('line', { x1: x - 12, y1: 180, x2: x, y2: 180, stroke: NAVY, 'stroke-width': 2.5 }, this.chain);
    const r = svgEl('rect', { x, y: 166, width: 34, height: 28, class: 'blk' + (anim ? ' new' : '') }, this.chain);
    if (anim) setTimeout(() => r.classList.remove('new'), 1000);
    this.chain.style.transform = `translateX(${-Math.max(0, n + 1 - 6) * 46}px)`;
    // drop blocks that scrolled out of view
    while (this.chain.childNodes.length > 24) this.chain.removeChild(this.chain.firstChild);
  },
  nextBlockX() { return 1430 + 46 * Math.min(this.count, 5) + 17; },
  act(a, kind) { if (a === 'attack' && this.attack) { this.lastUser = performance.now(); this.attack(kind); } },
  start(el, loop) {
    const L = qs('.ch-layer', el); L.innerHTML = '';
    const mv = new Movers(loop);
    const leaves = qsa('.leaf', el);
    const lv = n => qsa('.mk .l' + n, el);
    const shield = qs('.shield', el), ok = qs('.gw-ok', el), no = qs('.gw-no', el);
    const fake0 = qs('#fake0', el);
    let filled = 0, enroute = 0, building = false, autoK = 0;
    this.lastUser = -1e9;
    leaves.forEach(l => l.classList.remove('on')); qsa('.mk .on', el).forEach(e => e.classList.remove('on'));

    const pk = kind => {
      const g = svgEl('g', {}, L);
      if (kind === 'forged') svgEl('rect', { x: -8, y: -8, width: 16, height: 16, fill: ORANGE }, g);
      else if (kind === 'replayed') { svgEl('rect', { x: -8, y: -8, width: 16, height: 16, fill: BG, stroke: ORANGE, 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, g); svgEl('circle', { r: 3, fill: ORANGE }, g); }
      else { svgEl('rect', { x: -8, y: -8, width: 16, height: 16, fill: NAVY }, g); svgEl('circle', { r: 3, fill: BG }, g); }
      return g;
    };
    const gate = good => {
      shield.classList.remove('ok', 'no'); ok.classList.remove('on'); no.classList.remove('on');
      shield.classList.add(good ? 'ok' : 'no'); (good ? ok : no).classList.add('on');
      loop.after(300, () => { shield.classList.remove('ok', 'no'); ok.classList.remove('on'); no.classList.remove('on'); });
    };
    const build = () => {
      building = true;
      loop.after(200, () => lv(1).forEach(e => e.classList.add('on')));
      loop.after(480, () => lv(2).forEach(e => e.classList.add('on')));
      loop.after(760, () => lv(3).forEach(e => e.classList.add('on')));
      loop.after(1050, () => {
        const g = svgEl('g', {}, L);
        svgEl('rect', { x: -9, y: -9, width: 18, height: 18, fill: NAVY, transform: 'rotate(45)' }, g);
        mv.add(g, [[1088, 134], [1240, 180], [1408, 180], [this.nextBlockX(), 180]], {
          speed: 650,
          onDone: () => {
            g.remove(); this.addBlock(true);
            loop.after(350, () => {
              leaves.forEach(l => l.classList.remove('on')); qsa('.mk .on', el).forEach(e => e.classList.remove('on'));
              filled = 0; building = false;
            });
          }
        });
      });
    };
    const spawn = () => {
      if (building || filled + enroute >= 8) return;
      const slot = filled + enroute; enroute++;
      const g = pk('ok');
      mv.add(g, [[160, 180], [620, 180]], {
        speed: 620,
        onDone: () => {
          gate(true);
          mv.add(g, [[620, 180], [930, 180], [962 + 36 * slot, 220]], {
            speed: 620, hold: 0.22,
            onDone: () => { g.remove(); enroute--; leaves[slot].classList.add('on'); filled++; if (filled === 8) build(); }
          });
        }
      });
    };
    const flashLbl = kind => {
      const b = qs(`.rej button[data-atk="${kind}"]`, el);
      b.classList.add('flash'); loop.after(800, () => b.classList.remove('flash'));
      fake0.classList.remove('bump'); void fake0.getBoundingClientRect(); fake0.classList.add('bump');
    };
    const reject = (g, kind) => {
      gate(false);
      mv.add(g, [[620, 180], [620, 316]], { speed: 380, hold: 0.25, onDone: () => g.remove() });
      loop.after(260, () => flashLbl(kind));
    };
    this.attack = kind => {
      if (kind === 'forged') { const g = pk('forged'); mv.add(g, [[385, 14], [385, 180], [620, 180]], { speed: 560, onDone: () => reject(g, kind) }); }
      else if (kind === 'altered') {
        const g = pk('ok');
        mv.add(g, [[160, 180], [620, 180]], {
          speed: 560,
          onProgress: m => { if (!m.alt && m.d > 225) { m.alt = 1; g.firstChild.setAttribute('fill', ORANGE); } },
          onDone: () => reject(g, kind)
        });
      } else { const g = pk('replayed'); mv.add(g, [[385, 330], [385, 180], [620, 180]], { speed: 560, onDone: () => reject(g, kind) }); }
    };
    loop.after(1000, () => { spawn(); loop.every(760, spawn); });
    loop.after(3400, () => loop.every(4300, () => {
      if (performance.now() - this.lastUser > 9000) this.attack(['forged', 'altered', 'replayed'][autoK++ % 3]);
    }));
  },
  stop(el) {
    qs('.ch-layer', el).innerHTML = ''; this.attack = null;
    qsa('.leaf', el).forEach(l => l.classList.remove('on')); qsa('.mk .on', el).forEach(e => e.classList.remove('on'));
    qsa('.rej button', el).forEach(b => b.classList.remove('flash'));
  },
};

/* 06 · MPC rolling horizon + digital-twin drift detection */
MOD.s6 = {
  T: u => 48 + 3.2 * Math.sin(u / 1.7) + 1.6 * Math.sin(u / 0.61 + 1.3),
  Y: T => 222 - (T - 38) / (55 - 38) * 176,
  init(el) {
    this.el = el;
    // plan chart
    const s = qs('svg.plan', el); s.innerHTML = '';
    const defs = svgEl('defs', {}, s);
    const cp = svgEl('clipPath', { id: 'plclip6' }, defs);
    this.clipR = svgEl('rect', { x: 250, y: 0, width: 286, height: 270 }, cp);
    this.hz = svgEl('rect', { x: 250, y: 16, width: 270, height: 206, fill: TINT }, s);
    svgEl('line', { x1: 0, y1: 222, x2: 536, y2: 222, stroke: NAVY, 'stroke-width': 2 }, s);
    svgEl('line', { x1: 0, y1: 46, x2: 536, y2: 46, stroke: ORANGE, 'stroke-width': 2.5, 'stroke-dasharray': '8 7' }, s);
    const t1 = svgEl('text', { x: 536, y: 36, 'text-anchor': 'end', class: 'svg-cap' }, s); t1.style.fill = ORANGE; t1.textContent = '55 °C';
    svgEl('line', { x1: 250, y1: 16, x2: 250, y2: 222, stroke: NAVY, 'stroke-width': 2, 'stroke-dasharray': '3 5' }, s);
    svgEl('path', { d: 'M250 234v10h270v-10', stroke: NAVY, 'stroke-width': 2, fill: 'none' }, s);
    const t2 = svgEl('text', { x: 385, y: 266, 'text-anchor': 'middle', class: 'svg-cap' }, s); t2.textContent = '3 h';
    this.past = svgEl('path', { stroke: NAVY, 'stroke-width': 3.5, fill: 'none', 'stroke-linejoin': 'round' }, s);
    this.fut = svgEl('path', { stroke: NAVY, 'stroke-width': 3.5, fill: 'none', 'stroke-dasharray': '9 8', 'clip-path': 'url(#plclip6)' }, s);
    svgEl('circle', { cx: 18, cy: 18, r: 12, stroke: SOFT, 'stroke-width': 4, fill: 'none' }, s);
    this.ring = svgEl('circle', { cx: 18, cy: 18, r: 12, stroke: NAVY, 'stroke-width': 4, fill: 'none', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 0, transform: 'rotate(-90 18 18)' }, s);
    this.drawPlan(3, 3);
    // watch chart
    const w = qs('svg.watch', el); w.innerHTML = '';
    svgEl('line', { x1: 0, y1: 222, x2: 536, y2: 222, stroke: NAVY, 'stroke-width': 2 }, w);
    this.gap = svgEl('path', { fill: TINT, stroke: 'none' }, w);
    this.exp = svgEl('path', { stroke: GREY, 'stroke-width': 3, 'stroke-dasharray': '7 6', fill: 'none' }, w);
    this.mea = svgEl('path', { stroke: NAVY, 'stroke-width': 3.5, fill: 'none', 'stroke-linejoin': 'round' }, w);
    this.al = svgEl('line', { x1: 358, y1: 16, x2: 358, y2: 222, stroke: ORANGE, 'stroke-width': 2.5 }, w);
    this.alDot = svgEl('circle', { r: 8, fill: ORANGE }, w);
    this.alRing = svgEl('circle', { r: 8, fill: 'none', stroke: ORANGE, 'stroke-width': 2.5 }, w);
    const lg = svgEl('g', { class: 'svg-cap' }, w);
    svgEl('line', { x1: 0, y1: 10, x2: 26, y2: 10, stroke: NAVY, 'stroke-width': 3.5 }, lg);
    const a = svgEl('text', { x: 34, y: 15, class: 'svg-cap' }, lg); a.textContent = 'measured';
    svgEl('line', { x1: 150, y1: 10, x2: 176, y2: 10, stroke: GREY, 'stroke-width': 3, 'stroke-dasharray': '7 6' }, lg);
    const b = svgEl('text', { x: 184, y: 15, class: 'svg-cap' }, lg); b.textContent = 'physics expects'; b.style.fill = GREY;
    this.drawWatch(1, 0);
  },
  plan(u, up) { return this.T(u) + 0.38 * (u - up) * Math.sin(up * 3.1 + u * 0.7); },
  drawPlan(now, up) {
    let d = '';
    for (let x = 0; x <= 250; x += 5) { const u = now + (x - 250) / 100; d += (x ? 'L' : 'M') + x + ' ' + this.Y(this.T(u)).toFixed(1); }
    this.past.setAttribute('d', d);
    let f = '';
    for (let x = 250; x <= 520; x += 5) { const u = now + (x - 250) / 100; f += (x > 250 ? 'L' : 'M') + x + ' ' + this.Y(this.plan(u, up)).toFixed(1); }
    this.fut.setAttribute('d', f);
  },
  E: x => 146 + 30 * Math.sin(x / 62),
  drift: x => Math.max(0, x - 170) * 0.165,
  drawWatch(p, pulse) {
    const X = clamp(p) * 536;
    let e = '', m = '', top = [], bot = [];
    for (let x = 0; x <= 536; x += 4) {
      const ey = this.E(x); e += (x ? 'L' : 'M') + x + ' ' + ey.toFixed(1);
      if (x <= X) {
        const my = ey - this.drift(x) + 1.4 * Math.sin(x / 6.5);
        m += (x ? 'L' : 'M') + x + ' ' + my.toFixed(1);
        if (x >= 170) { top.push([x, my]); bot.push([x, ey]); }
      }
    }
    this.exp.setAttribute('d', e); this.mea.setAttribute('d', m);
    this.gap.setAttribute('d', top.length > 1 ? 'M' + top.map(q => q.join(' ')).join('L') + 'L' + bot.reverse().map(q => q.join(' ')).join('L') + 'Z' : '');
    const xa = 358, on = X >= xa;
    const ya = this.E(xa) - this.drift(xa) + 1.4 * Math.sin(xa / 6.5);
    this.al.style.opacity = on ? 1 : 0; this.alDot.style.opacity = on ? 1 : 0;
    this.alDot.setAttribute('cx', xa); this.alDot.setAttribute('cy', ya);
    this.alRing.setAttribute('cx', xa); this.alRing.setAttribute('cy', ya);
    const r = 8 + 18 * (pulse % 1);
    this.alRing.setAttribute('r', r.toFixed(1)); this.alRing.style.opacity = on ? (1 - (pulse % 1)) * .9 : 0;
  },
  start(el, loop) {
    let t0 = 0, lastPlan = 0, up = 0;
    const PERIOD = 3000, CYCLE = 8200, REVEAL = 5400;
    loop.add(t => {
      if (!t0) { t0 = t; lastPlan = t; up = 0; }
      const now = (t - t0) / 1000 * 0.55;
      if (t - lastPlan > PERIOD) {
        lastPlan = t; up = now;
        this.hz.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 600 });
      }
      const since = t - lastPlan;
      this.clipR.setAttribute('width', (286 * easeOut(clamp(since / 650))).toFixed(1));
      this.ring.setAttribute('stroke-dashoffset', (1 - since / PERIOD).toFixed(3));
      this.drawPlan(now, up);
      const c = (t - t0) % CYCLE;
      this.drawWatch(clamp(c / REVEAL), (t - t0) / 1100);
      this.mea.style.opacity = this.gap.style.opacity = c > CYCLE - 350 ? 0 : 1;
    });
  },
  stop() { this.drawPlan(3, 3); this.clipR.setAttribute('width', 286); this.ring.setAttribute('stroke-dashoffset', 0); this.drawWatch(1, 0); this.mea.style.opacity = this.gap.style.opacity = 1; },
};

/* 08 · live demo: wet the sensor → LEAK → SAFE → dry → BACK TO NORMAL */
MOD.s8 = {
  keys: { l: 'toggle', w: 'toggle', a: 'auto', r: 'reset' },
  init(el) {
    this.el = el; this.state = 'normal';
    const comb = qs('.comb', el); comb.innerHTML = '';
    svgEl('path', { d: 'M197 70H617' }, comb); svgEl('path', { d: 'M197 300H617' }, comb);
    for (let k = 0; k <= 10; k++) { const x = 207 + k * 41; svgEl('path', { d: k % 2 ? `M${x} 300V100` : `M${x} 70V270` }, comb); }
    const pad = qs('.pad', el);
    pad.addEventListener('click', e => { e.stopPropagation(); act('s8', 'toggle'); });
    pad.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); act('s8', 'toggle'); } });
  },
  set(st) { this.state = st; this.el.dataset.state = st; },
  clear() { this.el.classList.remove('dropping', 'wet', 'wiping'); },
  act(a) {
    if (!this.loop) return;
    if (a === 'toggle') this.toggle();
    else if (a === 'auto') this.auto();
    else if (a === 'reset') { this.cancel(); this.clear(); this.set('normal'); this.busy = false; }
  },
  cancel() { (this.pending || []).forEach(h => clearTimeout(h)); this.pending = []; },
  later(ms, fn) { const h = this.loop.after(ms, fn); (this.pending = this.pending || []).push(h); },
  pulse(pts, color, speed = 520, done) {
    const g = svgEl('g', {}, qs('.sig', this.el));
    svgEl('circle', { r: 6, fill: color }, g);
    this.mv.add(g, pts, { speed, onDone: () => { g.remove(); done && done(); } });
  },
  toggle() {
    if (this.busy) return;
    if (this.state === 'normal') this.leak();
    else if (this.state === 'leak') this.dry();
    else { this.clear(); this.set('normal'); }
  },
  leak() {
    this.busy = true;
    this.el.classList.add('dropping');
    this.later(480, () => {
      this.el.classList.add('wet');
      this.pulse([[407, 330], [407, 430]], ORANGE, 600, () => {
        this.set('leak');
        this.pulse([[362, 540], [362, 600], [197, 600], [197, 628]], ORANGE, 900);
        this.pulse([[452, 540], [452, 600], [617, 600], [617, 628]], ORANGE, 900);
        this.busy = false;
      });
    });
  },
  dry() {
    this.busy = true;
    this.el.classList.add('wiping');
    this.later(420, () => this.el.classList.remove('wet'));
    this.later(950, () => { this.el.classList.remove('wiping', 'dropping'); this.set('recovered'); this.busy = false; });
  },
  auto() {
    this.cancel(); this.clear(); this.set('normal'); this.busy = false;
    this.later(1400, () => this.leak());
    this.later(7200, () => this.dry());
  },
  start(el, loop) {
    this.loop = loop; this.mv = new Movers(loop); this.busy = false; this.pending = [];
    this.clear(); this.set('normal');
    loop.every(1300, () => {
      if (this.state === 'leak') { this.pulse([[407, 330], [407, 430]], ORANGE, 520); return; }
      this.pulse([[407, 330], [407, 430]], NAVY, 420, () => {
        if (this.state === 'leak') return;
        this.pulse([[362, 540], [362, 600], [197, 600], [197, 628]], NAVY, 520);
        this.pulse([[452, 540], [452, 600], [617, 600], [617, 628]], NAVY, 520);
      });
    });
  },
  stop(el) { this.cancel(); this.loop = null; qs('.sig', el).innerHTML = ''; this.clear(); this.set('normal'); this.busy = false; },
};

/* 10 · 5,000 companies → ~400 large consumers → 10 first targets */
MOD.s10 = {
  init(el) {
    this.el = el; this.cv = qs('canvas.dots', el); this.ctx = this.cv.getContext('2d');
    let s = 7; const rnd = () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6D2B79F5 | 0, ((s ^ (s >>> 7)) >>> 0) / 4294967296));
    const idx = [...Array(5000).keys()];
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    this.big = new Set(idx.slice(0, 400)); this.top = idx.slice(0, 10);
    this.draw({ appear: 1, big: 1, top: 1, pulse: -1 });
    qsa('.band', el).forEach(b => b.classList.add('on'));
  },
  draw({ appear, big, top, pulse }) {
    const c = this.ctx; c.clearRect(0, 0, 1600, 800);
    for (let i = 0; i < 5000; i++) {
      const col = i % 100, row = (i / 100) | 0;
      const a = clamp(appear * 1.25 - col / 100 - row / 400);
      if (a <= 0) continue;
      c.globalAlpha = a;
      c.fillStyle = '#CDCFCF';
      c.fillRect(col * 16 + 2, row * 16 + 2, 12, 12);
      if (this.big.has(i) && big > 0) { c.globalAlpha = a * big; c.fillStyle = NAVY; c.fillRect(col * 16 + 2, row * 16 + 2, 12, 12); }
    }
    c.globalAlpha = 1;
    if (top > 0) {
      for (const i of this.top) {
        const col = i % 100, row = (i / 100) | 0, cx = col * 16 + 8, cy = row * 16 + 8;
        const sz = 12 + 14 * easeOut(top);
        c.fillStyle = BG; c.fillRect(cx - sz / 2 - 3, cy - sz / 2 - 3, sz + 6, sz + 6);
        c.fillStyle = NAVY; c.fillRect(cx - sz / 2, cy - sz / 2, sz, sz);
        if (pulse >= 0) {
          const p = pulse % 1, r = sz / 2 + 4 + 22 * p;
          c.globalAlpha = (1 - p) * .9; c.strokeStyle = NAVY; c.lineWidth = 3;
          c.strokeRect(cx - r, cy - r, 2 * r, 2 * r); c.globalAlpha = 1;
        }
      }
    }
  },
  start(el, loop) {
    const bands = qsa('.band', el); bands.forEach(b => b.classList.remove('on'));
    loop.after(450, () => bands[0].classList.add('on'));
    loop.after(1900, () => bands[1].classList.add('on'));
    loop.after(3200, () => bands[2].classList.add('on'));
    let t0 = 0;
    loop.add(t => {
      if (!t0) t0 = t;
      const s = (t - t0) / 1000;
      this.draw({ appear: clamp((s - .3) / 1.1), big: clamp((s - 1.9) / .8), top: clamp((s - 3.2) / .6), pulse: s > 3.8 ? (s - 3.8) / 1.4 : -1 });
    });
  },
  stop(el) { this.draw({ appear: 1, big: 1, top: 1, pulse: -1 }); qsa('.band', el).forEach(b => b.classList.add('on')); },
};

/* 11 · click a block to focus it */
MOD.s11 = {
  init(el) {
    this.el = el;
    qsa('.cell', el).forEach((c, i) => c.addEventListener('click', () => act('s11', 'focus', i)));
  },
  act(a, i) {
    const bmc = qs('.bmc', this.el), cells = qsa('.cell', this.el);
    const same = cells[i].classList.contains('sel');
    cells.forEach(c => c.classList.remove('sel'));
    if (same) bmc.classList.remove('focus'); else { bmc.classList.add('focus'); cells[i].classList.add('sel'); }
  },
  stop(el) { qs('.bmc', el).classList.remove('focus'); qsa('.cell', el).forEach(c => c.classList.remove('sel')); },
};

/* 13 · partner tiles (placeholders until the list is in) */
MOD.s13 = {
  init(el) {
    const box = qs('.partners', el); box.innerHTML = '';
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const list = PARTNERS.length ? PARTNERS.slice(0, 6) : Array.from({ length: 6 }, () => null);
    const big = PARTNERS.length > 0 && PARTNERS.length <= 3;
    list.forEach((p, i) => {
      const t = document.createElement('div');
      t.className = 'ptile rv' + (p ? '' : ' ph') + (big ? ' big' : '');
      if (big) { const w = 540, gap = (1708 - list.length * w) / Math.max(1, list.length - 1); t.style.left = (106 + i * (w + (list.length > 1 ? gap : 0))) + 'px'; t.style.top = '286px'; }
      else { t.style.left = (106 + (i % 3) * 584) + 'px'; t.style.top = (240 + Math.floor(i / 3) * 296) + 'px'; }
      t.style.setProperty('--d', (0.25 + i * 0.12).toFixed(2));
      const logo = p && p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.name)} logo">` : '[LOGO]';
      if (big) {
        t.innerHTML = `<div class="logo">${logo}</div><div class="pn">${esc(p.name)}</div>` +
          (p.offer ? `<div class="po">${esc(p.offer)}</div>` : '') + (p.status ? `<div class="tag">${esc(p.status)}</div>` : '');
      } else {
        t.innerHTML = `<div class="logo">${logo}</div>` +
          `<div><div class="pn">${p ? esc(p.name) : 'Name'}</div><div class="po">${p ? esc(p.offer || '') : 'what they offer: pilot site / data / expertise / funding / network'}</div></div>` +
          ((p ? p.status : 'STATUS') ? `<div class="tag">${p ? esc(p.status) : 'STATUS'}</div>` : '');
      }
      box.appendChild(t);
    });
  },
};

/* 14 · QR code assembles itself, then stays crisp and scannable */
MOD.s14 = {
  init(el) {
    this.path = qs('.qr-path', el); this.path.setAttribute('d', QR_PATH);
    this.anim = qs('.qr-anim', el);
    this.runs = [...QR_PATH.matchAll(/M(\d+) (\d+)H(\d+)V\d+H\d+Z/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3] - +m[1] }));
  },
  start(el, loop) {
    this.anim.innerHTML = ''; this.path.style.opacity = 0;
    const rects = this.runs.map(r => {
      const e = svgEl('rect', { x: r.x, y: r.y, width: r.w, height: 1, fill: NAVY }, this.anim);
      e.style.opacity = 0; return { e, delay: 300 + Math.random() * 1100 };
    });
    let t0 = 0;
    const fn = loop.add(t => {
      if (!t0) t0 = t;
      const s = t - t0; let done = true;
      for (const r of rects) { const a = clamp((s - r.delay) / 250); r.e.style.opacity = a; if (a < 1) done = false; }
      if (done) { this.path.style.opacity = 1; this.anim.innerHTML = ''; loop.remove(fn); }
    });
  },
  stop() { this.anim.innerHTML = ''; this.path.style.opacity = 1; },
};

/* ───────────── boot ───────────── */
function boot() {
  for (const el of slides) { const m = MOD[el.id]; if (m && m.init) m.init(el); }
  if (EMBED) document.body.classList.add('embed');
  if (PRESENTER) { initPresenter(); return; }
  fit();
  if (!EMBED) initInput();
  if (chan) chan.addEventListener('message', e => {
    const d = e.data || {};
    if (d.type === 'goto') go(d.n + OFFSET, { broadcast: false });
    else if (d.type === 'act' && OFFSET === 0) act(d.slideId, d.action, d.arg, true);
    else if (d.type === 'hello' && !EMBED) send({ type: 'goto', n: cur });
  });
  const h = parseInt(location.hash.slice(1), 10);
  go((h ? h - 1 : 0) + (EMBED ? OFFSET : 0), { broadcast: false });
  if (EMBED) addEventListener('resize', fit);
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot); else addEventListener('load', boot);
})();
