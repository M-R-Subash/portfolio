# "The Signal" — build plan

Direction B from `idea.md`. Same shape as `plan-desk.md`, so you can compare them side by side. Plan only, no code.

---

## 1. The idea in one paragraph

The site is a radio at night. The visitor sees a dial, a frequency scale, and a wall of static. There are five stations. Each station is a chapter of your life, and the station plays it: a low voice, a rustle of paper, a keyboard, a phone ringing. Between stations there is only static and a hiss. The visitor's job is to tune, and to listen. It feels like finding a person on a shortwave radio, not like reading a CV.

Why it fits you: it costs almost no art. It is pure sound, type, and canvas noise. It reads as "creative developer" in one second, and it is the cheapest of the three to build well. It is also the most memorable in a room full of silent portfolios.

Risk to face now: it depends on audio. A visitor with sound off must still get the full site. The static must carry the mood alone, and it can.

---

## 2. Stations (content map)

| Frequency | Station | Real content |
| --- | --- | --- |
| 88.4 | **ORIGIN** | Name, Coimbatore, one-line pitch, how you started (school computer lab) |
| 94.2 | **SIGNAL WORK** | YS Innovation internship, 2026 Jan – Present, the 4 internship bullets |
| 101.6 | **TRANSMIT** | 5 projects: YS LEADGEN, YS DESK, CHENDUR DIGITALS, YS ACADEMY, VINMAGAL |
| 107.3 | **TOOLKIT** | 12 technical skills + 5 soft skills, read as a station log |
| 112.9 | **TRAINING** | 4 education entries + CV download |
| 118.0 | **CALL BACK** | Email, GitHub, LinkedIn, phone |
| ?? | **UNKNOWN** | A hidden station between 96 and 97. Static only until found. It holds the "why I code" note. |

The unknown station is the hook. The scale shows a small gap in the numbers, and the dial gets harder to move near it.

---

## 3. The screen, in numbers

- **Layout:** a real radio face. Left: big dial with a needle. Centre: a frequency readout in a seven-segment font. Right: a speaker grille made of CSS dots. Bottom: a row of small physical buttons (SCAN, HOLD, BACK, PLAIN).
- **Palette:** deep charcoal `#0b0d0c`, dial green `#7bffa0`, amber needle `#ffb04a`, paper white `#e9e6dd`. Old hardware, not sci-fi.
- **Static:** one full-screen canvas with animated noise, low opacity, plus a moving scanline. This is the whole "graphics" budget.
- **Type:** one mono for readouts, one serif for the content panels (like a printed station log). No 3D text.
- **Motion:** the needle moves with inertia. The readout flickers one character on change. The grille dots pulse with the audio level, if sound is on.

---

## 4. Interaction spec

### 4.1 Tune
- Drag the dial, scroll the mouse wheel, or use arrow keys. The needle moves with weight, not linearly.
- Near a station, static gets quieter, the station name fades in, and the readout snaps. This "snap" is the whole joy of the site — make it feel physical.
- A "SCAN" button sweeps to the next station on its own, for visitors who do not want to hunt.

### 4.2 Listen
- Selecting a station opens a panel styled as a printed log sheet, sliding up over the lower half of the radio.
- Text appears at a readable speed, not a typing gimmick. The visitor can move on at once.
- Projects open as 5 cards in a horizontal strip inside the panel, like photos clipped to the log.

### 4.3 Sound
- Off by default. One big switch: "turn on the radio".
- Sound on: a soft static bed, a station ident voice or tone per station, paper and keyboard foley, one click per button.
- Sound off: the same site, with a wave visual moving in place of the audio level. Nothing is lost.
- No music. No licence problem, no taste problem, and it keeps the mood.

### 4.4 Scroll
- Scroll tunes the dial. That is the only thing scroll does. The page never moves.

---

## 5. Tasks (the part that makes them stay)

**Task 1 — "Find the unknown station"**
- Hunt between 96.0 and 97.0. The static hides a faint morse or a voice.
- Found → the "why I code" note plays and prints.
- Hint: the scale has a tiny dot in the gap after 90 seconds.

**Task 2 — "Tune by ear"**
- Three short clips: a real bug you fixed (typing that stops), a client call, a page loading. The visitor picks which one is "a good day".
- Their answer unlocks a short line about how you work. No wrong answer is punished; each one gives a different, true reply.

**Task 3 — "Read the log"** (optional)
- The toolkit station prints skills as a radio log with signal strength bars (your level numbers).
- One skill per station is "weak signal" and, when clicked, gives an honest line: "still learning, here is what I am building to fix that."

Rules: sound is never required. Every station is reachable two ways: dial and buttons. Nothing is timed.

---

## 6. Mobile version

This direction is the easiest on a phone, which is a real advantage.

- The dial becomes a vertical strip the thumb drags. Station names sit on the strip.
- The readout shrinks to one line at the top. The panel becomes a bottom sheet.
- The static canvas drops to half resolution and 30 fps. One scanline, no grille pulse.
- Arrow keys are replaced by large previous/next buttons.

---

## 7. The plain page (safety net)

`/plain` — the full site as normal text, same content as the stations.

- Linked from the radio's PLAIN button and the footer.
- This is the indexed page and the 30-second-read page.
- Also the fallback if canvas or audio fails.

Same as Direction A. This part does not change between directions.

---

## 8. Assets you need to make

| Asset | File | Budget |
| --- | --- | --- |
| Static loop | 1 canvas shader or noise loop | code only |
| Static bed | 30 s loop, mono, 64 kbps | ≤ 250 KB |
| Station idents | 6 short tones/voices | ≤ 30 KB each |
| Foley | click, tune click, paper, dial whirr | ≤ 20 KB each |
| 5 project images | reuse current WebP | ≤ 90 KB each |
| Fonts | 1 mono + 1 serif | ≤ 60 KB total, subset |

No 3D models. No textures. This is the lightest of the three by far.

Things you must record or fake: 3 short voices or tones. If you do not want your voice, use a synth tone per station and let the text do the talking.

---

## 9. Tech stack

- 2D only. Canvas 2D for static and the grille; CSS for the dial, needle, and panels.
- **No Three.js.** That is a feature: the whole thing ships small and runs on any phone.
- Web Audio API for the static bed and the foley, loaded only after the visitor turns sound on.
- Dial physics: one spring value, driven by pointer, wheel, and keys. Reuse the same spring for the needle and the panel.
- Content in `Data.tsx`, extended with `frequency` per entry. One data file, one truth.
- Keep Lenis? Not needed. Scroll is remapped to tuning, so plain `wheel` and `touchmove` with `{ passive: true }`.

---

## 10. Build order (each step ships)

1. **Day 1 — the face.** Radio layout, dial, needle, readout, static canvas. Tune it with the wheel. If this already feels good, the site will work.
2. **Day 2 — the panels.** All six stations wired to real content. The site is now usable.
3. **Day 2 — `/plain`.** Two hours, already written content.
4. **Day 3 — sound.** Static bed, five buttons, one foley pack. Off by default, remembered.
5. **Day 4 — the unknown station** and its note.
6. **Day 5 — phone.** Vertical dial, bottom sheet, half-res static.
7. **Day 6–7 — polish.** Reduce static on weak devices, reduced motion (no scanline), key access to every station.

One week, honestly. It is the fastest of the three to finish well.

---

## 11. Rules I will hold the work to

- The site is complete and good with sound off.
- Every station is reachable by pointer, by wheel, and by keyboard.
- Static never covers text. It sits behind, at low opacity.
- Audio only starts after a click. Never autoplay.
- `prefers-reduced-motion` stops the scanline and the flicker, keeps the dial.
- `/plain` never breaks.

---

## 12. Open questions for you

1. Your voice for the station idents, or synth tones only?
2. Do you know morse, or should the hidden station use a hum instead?
3. Is a printed-log serif right for you, or do you want everything monospace?
4. Are the 5 projects enough for the strip, or should the education projects appear too?
5. Would a "good night / good morning" tint on the radio (warm vs cool light) be worth it?

---

## Honest comparison with A

- **Cheapest and fastest:** B. One week, no models, good on phones.
- **Most memorable:** A, but only if the room is well lit. A bad 3D room is worse than a good radio.
- **Most "developer":** B. Most "designer with a world": A.
- **Weakest point of B:** people who do not read instructions may only see static and leave. You must put a big obvious dial and a hint line.
