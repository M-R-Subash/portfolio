# "The Desk at 3 AM" — build plan (v2)

Direction A from `idea.md`. Plan only. No code yet.

## What changed from v1

- **Primitives first.** No Blender models. The room is built from beveled boxes in code. Models become an optional upgrade, not a dependency.
- **The room is alive.** The lamp is clickable, the monitor has a moving code glow.
- **The visitor is never lost.** A small dock appears after a few seconds. Keyboard keys jump between objects. "Read as text" is always visible.
- **Panels look like the thing they came from.** A notebook opens as a notebook, the window as frosted glass.
- **New sections:** phone, performance, accessibility, writing, light and theme. These were missing in v1 and they decide whether the site is good.
- **Light is decided, not an open question:** the room is night only, the lamp is the switch, and the HTML panels follow the visitor's system theme. See 3.1.
- **Scope is tiered**, so the site can ship in stages.

---

## 1. The idea in one paragraph

The visitor opens the site at night. A dark room, a desk, a monitor, a lamp, a wall of sticky notes, a window. The mouse moves the camera a little, like real depth. They click an object, the camera moves to it, and the content opens on the desk. That is the whole site: one room, six things to touch. They are not scrolling a page — they are sitting at your desk at 3 in the morning, which is when you build.

---

## 2. What is on the desk (content map)

Every object has a job. Nothing is decoration without a job.

| Object | Opens | Your real content |
| --- | --- | --- |
| **Monitor** (glowing, live) | Projects | 5 projects: YS LEADGEN, YS DESK, CHENDUR DIGITALS, YS ACADEMY, VINMAGAL |
| **Stack of papers** | Experience | YS Innovation, Coimbatore — Full Stack Intern, 2026 Jan – Present |
| **Sticky notes** (wall) | Skills | 12 technical + 5 soft skills |
| **Mug** (steam) | About me | Name, one-line pitch, Coimbatore, what you are learning now |
| **Notebook** | Education + CV | 4 education entries + the PDF |
| **Window** | Contact | Email, GitHub, LinkedIn, phone |
| **Lamp** | Nothing opens | Toggles the room light. Mood only. |

The 5 projects are tabs inside the monitor, not 5 separate objects. That teaches the visitor that an object can hold more than one thing.

---

## 3. The room, in numbers

- **Geometry: primitives only.** Box desk, box monitor (with a slightly inset screen plane), cylinder lamp arm + cone shade, cylinder mug, box notebooks, thin planes for papers, a box wall with a window hole. Every edge gets a small bevel (`bevelSegments: 1`), because a sharp box reads fake and a beveled box reads designed.
- **Object count:** about 30 meshes. That is nothing. The room should load in under 100 ms after the 3D library is ready.
- **Camera:** fixed 45° view, slightly above the desk, like sitting in the chair. Field of view 40°.
- **Mouse parallax:** camera moves ±3° with a heavy spring. Never a whip.
- **Light:** one warm desk lamp (key, 2700K), one cold monitor glow (fill, 6500K, blue). Darkness outside the lamp cone. This one choice makes the mood.
- **Palette:** walls `#0a0a0c`, desk wood `#3b2a1e`, paper cream `#e8e0d0`, monitor blue `#7cc4ff`, lamp amber `#ffb46b`.
- **Type in 3D:** none. All text is HTML on top. Sharp, searchable, fast.
- **Dust:** a few slow specks in the lamp light. Turn off on weak devices.
- **No shadows on phones.** One fake blurred ellipse under each object instead. It looks the same and costs almost nothing.

---

## 3.1 Light and theme (decided)

There is no light/dark theme switch for the room. A 3D room cannot change theme like a CSS class. Light mode in a room means a second light setup, a second palette, and a second look to test. Done badly, it looks like a night scene with the brightness turned up.

So the site has two separate things:

**The room: night only.**
- Dark room, lamp on, monitor blue. One mood, one palette, one set of tests.
- The **lamp click** is the only brightness control the visitor gets. Lamp off → the room turns mostly monitor-blue. It always starts on, and it is not saved.
- Nothing else changes the room's colour.

**The HTML panels: follow the system theme.**
- The monitor, notebook, window, papers, and mug panels have a light version and a dark version.
- They follow the visitor's `prefers-color-scheme` by default. A small switch in the panel corner lets them change it, and the choice is saved in `localStorage`.
- Why: panels hold long text, links, and code. Those must match what the visitor's eyes expect. The room is art; the panels are documents.
- This keeps the room's mood and still gives everyone a readable page.

**Morning mode is deferred, not dropped.**
- It means daylight outside the window, warmer light, softer shadows, and a slow transition.
- Cost: about 2–3 days, because it needs its own light rig, palette, transition, and tests.
- It sits in the "ship after" tier. No panel work depends on it, so it can be added later without a redesign.

---

## 4. Interaction spec

### 4.1 The lamp
- Click the lamp → the warm key light goes off or on. The room becomes mostly monitor-blue when off.
- This is a toy, not a setting. It is not saved and it always starts on.
- Morning mode (a second palette with window daylight) is **deferred**. It is a second full look to design, light, and test.

### 4.2 The monitor glow
- The screen shows a slow moving column of abstract code lines: bars of different lengths, a blinking block, one line that scrolls.
- **No readable text.** At that size real text becomes mush.
- It runs at 10 frames per second, not 60, on a small canvas used as a texture.
- It stops when the tab is hidden (`visibilitychange`). It stops when the monitor panel is open.
- Empty room, no click: this glow is what makes the room feel occupied.

### 4.3 Hover and click
- The tool cursor (a ring) locks onto an object and shows its name in small type: "projects", "about me".
- The object lifts 2 cm and gets a soft outline. Nothing else moves.
- Click → the camera flies to the object in `0.9s` ease-out → the panel opens in the room.
- Back: `Esc`, a corner back button, or click empty space. Always these three.

### 4.4 The dock (so nobody is lost)
- Six small icons: projects, experience, skills, about, education, contact.
- **Hidden for the first 8 seconds.** Then it fades in small, in a corner, never over the desk.
- Clicking an icon does exactly what clicking the object does. Same camera flight, same panel.
- The dock does not replace the room. It is a shortcut for people in a hurry.

### 4.5 Keyboard
- `1`–`6` jump to the six objects. Only when no panel is open.
- `Esc` closes a panel, then zooms back out.
- Focus is always visible. Tab order follows the dock.
- **Command palette (Cmd+K): dropped.** It is a developer toy, it is a real component to build well, and almost no visitor will press it.

### 4.6 Scroll
- Scroll only tilts the camera down a little and moves the lamp glow. It hints "there is more" but never moves the layout.
- Every object is reachable by click alone. Nothing is behind scroll.
- If the visitor scrolls a lot, show one line: "click the objects, they open".

---

## 5. Panels that match their object

One shared base panel, six skins. Same back button, same close rules, different feel.

| Object | Panel |
| --- | --- |
| Monitor | Dark IDE window. Tabs for the 5 projects. Stack tags, live link, and a "hardest bug" toggle per project. |
| Papers | Cream paper sheet, slightly rotated, with the internship bullets as a list. |
| Notebook | Two-column spread. Education on the left, CV download on the right. |
| Window | Frosted glass card. Email and phone with copy-to-clipboard and a small "copied" toast. Link rows. |
| Mug | Small card with your pitch and one honest line about what you are learning. |
| Notes | The wall itself zooms in. Notes peel toward the camera. |

Build the monitor and the window first. They are used most, and they prove the pattern.

---

## 6. Tasks (optional, always)

**Discovery pill.** A small paper tab in a corner: `0 / 3`. It sits quietly on the desk edge, not in a screen corner like a game HUD. It tells curious people that there is more without shouting.

**Task 1 — Find the three hidden things.** A key under the papers, a photo behind the monitor, a ticket in the notebook. All three → a hand-written note slides out with your "why I code" story, which appears nowhere else. Hint: after 45 seconds, the cursor ring pulses once near a hidden thing.

**Task 2 — The bug hunt.** The monitor shows a 12-line snippet from a real bug you fixed (suggestion: the Lenis scroll limit from this week — a true story). Click the wrong line. Correct → green text: "you debug faster than me. That one cost me an hour." Wrong → a short hint, no punishment.

**Task 3 — Sort the sticky notes** (later). Drag 17 notes into "shipped with" / "learning". Each right answer gives one line about what you built with that tool.

Rules: every task is optional and skippable. Every panel, link, and the CV work with zero tasks done. Tasks only unlock bonus stories. Nothing needs a keyboard, sound, or fast reflexes.

---

## 7. The phone (designed now, not later)

The room is too wide for a phone. Do not shrink it. **A phone is not a small laptop.**

- **Framing:** the camera moves to a tall, straight-on view of the same desk. Portrait first.
- **Movement:** drag left and right to pan across the desk. Five dots on the bottom show which object you are near.
- **Input:** tap = focus. There is no hover, so every hover hint must also exist as always-visible text on a phone.
- **Dock:** always visible on a phone (no 8-second delay). It is the main way to move.
- **Panels:** full-height sheets that slide from the bottom, with a drag handle. Not camera flights to a tiny object.
- **Quality:** half geometry detail, no dust, no real shadows, monitor glow at 5 fps, static resolution cap at 2× on a phone screen.
- **Weak device:** if the frame rate stays under 30 for 3 seconds, switch to one still image of the room with the same clickable hotspots. It still works and it still looks like yours.

---

## 8. Performance budget (measured, not guessed)

| Measure | Target |
| --- | --- |
| First useful paint (header, name, "Read as text") | under 1.5 s on a normal phone |
| 3D library loaded | only after the boot screen, `next/dynamic`, `ssr: false` |
| Scene ready | under 2.5 s on a normal phone, under 1.2 s on a laptop |
| Frame rate, laptop | 60 fps |
| Frame rate, mid phone | 30 fps minimum |
| Total 3D payload | under 400 KB gzipped (no models, so this is easy) |
| Draw calls | under 40 |
| Texture count | under 5 (one is the live screen) |

Rules that follow from the budget:
- One material family per object. Share materials.
- No post-processing (no bloom, no blur passes). Fake the glow with a soft plane behind the screen.
- No real-time shadows on phones. Fake contact shadows everywhere if needed.
- Pause the whole render loop when the tab is hidden and when a panel covers the room.
- Measure with the frame rate counter during development. If a scene change drops 10 fps, it does not ship.

---

## 9. Accessibility

- **Motion:** `prefers-reduced-motion` removes the parallax, the camera flights (panels open in place instead), the dust, and the monitor glow. The room still works.
- **Reading:** every object is reachable by Tab and Enter, and the panel is a real dialog with focus moved into it and returned on close.
- **Contrast:** panel text is at least 4.5:1 on its background. The dark room must not become a dark-on-dark page.
- **Screen readers:** the objects have real accessible names, the dock is a list, the tasks have plain labels.
- **No sound required.** If a hover sound is added, it is off by default.
- **The plain page** is the complete accessible version, always one click away.

---

## 10. The words (this is half the site)

The scene gets them in the door. The writing keeps them.

- **Pitch line:** one sentence, concrete, no "passionate developer". Name what you build and for whom.
- **Each project:** one line of what it is, one line of what it does (a number if possible), the stack, and **the hardest bug**. The bug lines are the ones that make you hireable, because they show how you think.
- **Experience:** the four internship bullets rewritten from "did X" to "shipped X, which did Y".
- **About me:** three short paragraphs max. Why you code. What you are learning. Not a list.
- **Contact:** one line under the links: what you want (a role, freelance work, an intern spot).
- **Proof:** the monitor tabs use the real screenshots you already have. No mockup frames with fake text.

Write all of this before touching the 3D. The copy is the part that gets you the job; the room is why they remember you.

---

## 11. The plain page (safety net)

`/plain` — the full site as normal text. Same content, no 3D, no canvas.

- One click from the top of the room: **"Read as text"** (not "plain view" — that sounds like the bad version).
- Also in the dock's last slot and the footer.
- This is the page search engines index, and the page a busy recruiter can read in 30 seconds.
- It is also the fallback if WebGL fails or the device is too weak. If the 3D dies, the site still works.

---

## 12. Assets you need

| Asset | Status |
| --- | --- |
| Room geometry | **drawn in code, primitives** |
| 5 project screenshots | already have them (WebP, ≤ 90 KB each) |
| Live screen texture | drawn on a canvas at runtime |
| Fonts | 1 grotesque + 1 mono, subset, ≤ 60 KB |
| Sounds | none required. Optional: 4 short clicks, off by default |
| Models (`.glb`) | **not needed.** Optional later upgrade |

This is now the lightest of the three directions in asset work, and still the warmest.

---

## 13. Tech stack

- `three` + `@react-three/fiber` + `@react-three/drei`. No physics engine. Nothing moves on its own except the camera and the dust.
- Loaded with `next/dynamic` + `ssr: false`, after the boot screen.
- Keep Lenis for the small scroll hint. Use `useFrame` for the scene, CSS transitions for panels. No third animation library.
- State: one small store (`zustand`) for `focus`, `found`, `lightOn`. Not a global event bus.
- Content stays in `Data.tsx`, extended with `hotspot`, `bug`, and `answer` fields. One data file, one truth.
- Boot screen is honest: a real load bar for the 3D chunk ("building the room… 62%"). It appears once a day.

---

## 14. The five phases

Five phases. Each phase ends with a site that works and can go live. If you stop after any phase, you still have a portfolio.

### Phase 1 — The room
**Goal:** a place, not a page. This phase decides the whole project.

- Primitives scene: desk, monitor, lamp, mug, notebook, papers, wall, window.
- Warm lamp light + cold monitor fill. Dust specks.
- Mouse parallax with a heavy spring.
- Live monitor glow at 10 fps, stopped when the tab is hidden.
- Lamp click on/off.
- Frame rate counter and the performance budget wired in from day one.

**Done when:** it already feels like a room before anything is clickable, and it holds 60 fps on a laptop.
**Time:** 4 days.
**Risk:** if it does not feel like a place in 4 days, change the light and the camera, not the code. If it still does not work, this is the moment to stop and go back to Direction B.

### Phase 2 — The content
**Goal:** every object opens its real content. The site becomes useful.

- Camera fly-to on click, with the three ways back (`Esc`, button, empty space).
- Panel base + the monitor panel (5 project tabs, stack tags, live links, hardest bug).
- Panel base + the window panel (email and phone with copy-to-clipboard and a toast, GitHub, LinkedIn).
- Camera focus on hover with the object name.
- The real project screenshots in the monitor tabs.

**Done when:** a visitor can read every project and copy your contact without leaving the room.
**Time:** 5 days. Do not start the other panel skins here.

### Phase 3 — No one gets stuck
**Goal:** the site is fast to read for busy people and ready for search engines.

- `/plain` page, written from the same data file.
- "Read as text" button, always visible, top corner.
- Dock with 6 icons, hidden for 8 seconds, then small.
- Keyboard `1–6` and `Esc`, with visible focus.
- Honest boot screen with a real load bar.
- Metadata, open graph, sitemap, robots: all point at `/plain` as the indexable page.
- Panel light/dark switch, saved, default follows the system.

**Done when:** a recruiter with 30 seconds can read everything, with a mouse, a keyboard, or a screen reader.
**Time:** 3 days.

### Phase 4 — The phone
**Goal:** the phone version is designed, not shrunk. This phase always comes before any task.

- Portrait camera framing, drag to pan, five dots.
- Tap to focus, no hover states, always-visible dock.
- Panels as bottom sheets with a drag handle.
- Half geometry detail, no dust, no real shadows, glow at 5 fps.
- Weak-device fallback: one still image with the same hotspots.
- Full `prefers-reduced-motion` pass on both phone and desktop.
- Frame rate and load time written down, on a real phone.

**Done when:** you have held it in your hand on a mid-range phone, at 30 fps or more, and every object is reachable by tap.
**Time:** 4 days. If this phase slips, cut features from Phase 5. Never cut this phase.

### Phase 5 — Play and polish
**Goal:** the reason to stay. Everything here is optional for the visitor.

- Discovery pill (`0 / 3`) as a paper tab on the desk edge.
- Hidden things: key, photo, ticket → the "why I code" note.
- Bug-hunt task on the monitor.
- Sticky-note sort task, only if time allows.
- Remaining panel skins: papers, notebook, mug.
- Sound: 3–4 short sounds, off by default.
- Final tuning: light, camera spring, panel timing. This is where the site is won.

**Done when:** a stranger who never reads instructions still finds a task within a minute, and every task can be skipped.
**Time:** 4 days.

**Total: about 4 weeks.** Morning mode is not in any phase. It is an add-on after launch (see 3.1).

---

## 15. Scope tiers, mapped to the phases

**Ship first (Phases 1–3)**
The room, the real content on the monitor and window, `/plain`, "Read as text", dock, keyboard, boot screen, panel theme switch.
*At this point the site is already better than the current one.*

**Ship second (Phase 4)**
The phone version and the reduced-motion pass.
*This is the phase that makes people respect the work, and the one most likely to be skipped. Do not skip it.*

**Ship third (Phase 5)**
Tasks, remaining panel skins, sound, final tuning.

**Ship after launch**
Morning mode, sticky-note sort if it was cut, cassette audio.

**Skip**
Cmd+K palette, Blender models, post-processing bloom.

---

## 16. What we measure

- Frame rate on a laptop and a mid phone, written down, before and after any scene change.
- Time to first useful paint, and time to a clickable room.
- Which objects get clicked (one small event per object). If nobody opens the notebook, the notebook is in the wrong place — fix the room, not the panel.
- Task start vs task finish. If a task starts and never finishes, it is not fun. Cut it.
- Bounce on the boot screen. If it is high, the load bar text is wrong or the wait is too long.

---

## 17. Open questions for you

1. Do you have a photo of your real desk? It helps the layout and the light feel true, not generic.
2. Is the Lenis scroll bug the right one for the bug-hunt task? It is true and it is recent.
3. Do you want any sound at all (a click, a lamp switch), or keep it silent?
4. Do you want a light/dark switch inside the panels, or should they only follow the system setting?
5. Is your CV PDF the public version, or a lighter one for the web?

---

## 18. Rules I will hold the work to

- Every object reachable by click, by dock, by keyboard, and by touch. Nothing hover-only.
- Nothing hidden behind scroll.
- The room never blocks the content. `/plain` is one click away, always.
- 60 fps laptop, 30 fps mid phone, measured.
- `prefers-reduced-motion` keeps the room, removes the motion.
- `prefers-color-scheme` is respected by every panel. The room stays night.
- Text in HTML. Never baked into the 3D scene.
- If a scene change drops 10 fps, it does not ship.

Say the word and I start at Phase 1: the room.
