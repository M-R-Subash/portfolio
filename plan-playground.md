# "The Playground" — build plan

Direction C from `idea.md`. Same shape as `plan-desk.md`, so you can compare them side by side. Plan only, no code.

---

## 1. The idea in one paragraph

There is no page and no room. There is one big canvas, and it is a physics toy. Your name falls from the top as heavy letters the visitor can kick around. Your skills are blocks they can throw. Your projects are five doors standing on the floor, and a door only opens when the right block hits it. Everything has weight, bounces, and stacks. The visitor does not read your portfolio — they play with it, and the content is what they find while playing.

Why it fits you: you have no art assets. Blocks, doors, and type are all you need, and that is exactly what a physics scene is made of. It is the most interactive per line of code, and it reads instantly as "he built something for me". It also shows off JavaScript skill better than either 3D scene, because the physics is the product.

Risk to face now: it can become a gimmick that hides your content. Every door must open in one or two throws, and a plain read must always be one click away.

---

## 2. The floor plan (content map)

One side-scroll room, about 3 screens wide. The camera follows the mouse a little and pans when the visitor drags.

| Thing | What it is | Real content |
| --- | --- | --- |
| **Your name** | 12 heavy letters, fall in on load, kickable | "SUBASH M R" |
| **5 doors** | Standing on the floor, one per project | YS LEADGEN, YS DESK, CHENDUR DIGITALS, YS ACADEMY, VINMAGAL |
| **Skill blocks** | 12 labelled boxes in a pile near the start | the 12 technical skills |
| **Soft-skill balloons** | 5 light shapes that float and drift | the 5 soft skills |
| **The briefcase** | Heavy box, hard to move | Experience: YS Innovation internship |
| **The shelf** | High ledge, needs stacking to reach | Education, 4 entries + CV |
| **The postbox** | At the far right | Contact: email, GitHub, LinkedIn, phone |
| **The trapdoor** | In the floor, opens when the right block lands on it | the hidden "why I code" note |

The shelf is the key design idea: to read your education, the visitor must stack blocks. That is a real small task, and it teaches the rules of the world without a tutorial.

---

## 3. The scene, in numbers

- **Physics:** 2D. Gravity 9.8, fixed timestep, no ragdolls. 2D is 5× cheaper than 3D and reads better for stacking.
- **Camera:** follows the pointer by ±40 px, with heavy spring. Drag to pan the 3-screen room.
- **Palette:** paper `#f2efe6` background, ink `#141414` shapes, one accent `#e8452c` for anything interactive. Two colors plus one. That is the whole look.
- **Shapes:** rounded rectangles, circles, and doors. No images at all except 5 project covers, shown inside an open door.
- **Type:** one heavy grotesque for the name and door labels, one mono for the detail panels. Text in HTML, always.
- **Light:** fake. A soft shadow under each object, drawn as a blurred shape. No lighting math.

This is the direction that can look the most designed with the least asset work. Think a printed poster that moves.

---

## 4. Interaction spec

### 4.1 Load
- Letters drop in and settle. Skill blocks fall into a pile. Doors swing once and stop.
- Then a single line: "throw something".
- The boot screen is the fall itself. No separate preloader needed.

### 4.2 Grab and throw
- Press on any block, drag back, release. It gets a real arc, spin, and bounce.
- Mass matters: skill blocks are light, the briefcase is heavy, the name letters are medium.
- Right click or a small button resets the room to its start state. Always available.

### 4.3 Discover
- Hover a door → its project name shows. Click a door → a panel opens like a page taped to the door.
- Hit a door with a block → it swings open and the panel opens with it. This is the intended way, and it is fun.
- The panel holds the real text: description, tools, live link.
- Two ways in, always: throw, or click. Never only one.

### 4.4 Scroll
- Scroll does not exist. The mouse wheel zooms slightly (0.9–1.1) for a toy-feel.
- This is the biggest break from the current site: no scroll at all.

---

## 5. Tasks (the part that makes them stay)

**Task 1 — "Open all five doors"**
- Each door wants the right kind of block: the WordPress block, the Shopify block, the TypeScript block, and so on.
- The door label hints at the answer in plain words. No guessing game.
- All five open → the trapdoor unlocks and the "why I code" note comes up.
- This one task *is* your project section, played.

**Task 2 — "Reach the shelf"**
- Stack blocks and the briefcase to climb to the education shelf.
- Physics is honest, so the tower will fall the first time. That is the point, and it is funny.
- A "help me" button after 60 seconds drops three extra blocks. No dead end.

**Task 3 — "The perfect throw"**
- A hoop above the postbox. Land a block in it and the postbox spits out a small card with your contact, ready to copy.
- Resets every 10 seconds so a failure is never final.

Rules: every task has a skip button. Every task gives content, not a badge. Nothing needs fast reflexes for more than a second. Touch works the same as mouse.

---

## 6. Mobile version

Physics is the same on a phone; the input is the work.

- Drag = grab (the same gesture as a throw, so it is one system).
- One-tap buttons for the doors replace hover: a row of small door icons at the bottom.
- The room is 3 screens wide → on a phone turn it 2 screens and reduce the block count to 8.
- Physics quality: fixed 60 Hz, cap the object count at 60, no continuous collision checks on small blocks.
- Weak device: if the frame rate drops below 30 for 3 seconds, switch to a static poster of the room with the doors and panels still clickable.

---

## 7. The plain page (safety net)

`/plain` — the full site as normal text, same content as the doors.

- Linked from the first line on screen ("just read it") and the footer.
- The indexed page and the 30-second-read page.
- Also the fallback if canvas fails.

Same as the other two. This does not change between directions.

---

## 8. Assets you need to make

| Asset | File | Budget |
| --- | --- | --- |
| Shapes, doors, letters | drawn in code | 0 KB |
| 5 project covers | reuse current WebP | ≤ 90 KB each |
| Physics engine | `rapier2d` or `matter-js` | 200–400 KB gzipped |
| Fonts | 1 grotesque + 1 mono, subset | ≤ 60 KB total |
| Hover / grab / bounce sounds | 4 short | ≤ 20 KB each, off by default |

Almost no asset work. That is the real cost advantage here. The time goes into tuning the physics so it feels good, not into modelling.

---

## 9. Tech stack

- 2D canvas via `@react-three/fiber` with an orthographic camera, or plain `pixi.js`. Prefer `pixi.js` for 2D-only work; it is smaller and simpler than Three.
- Physics: `@dimforge/rapier2d-compat` for good stacking, or `matter-js` for a quicker start with softer stacking. Rapier if the shelf-stacking task matters.
- No Three.js 3D scene. Keep the load light.
- State: `zustand` for door open state and task progress. `localStorage` for progress.
- Content in `Data.tsx`, extended with `unlockBlock` per project. One data file, one truth.
- Loaded with `next/dynamic`, `ssr: false`. The panels and `/plain` never depend on physics.

---

## 10. Build order (each step ships)

1. **Day 1 — the toy.** One canvas, gravity, grab-and-throw with 10 boxes. If this does not feel good in 30 seconds of play, stop and pick A or B. Long, honest test.
2. **Day 2 — your name and the door row.** Name falls and settles; 5 doors stand and open.
3. **Day 3 — panels.** Click a door → real project content. The site is now usable.
4. **Day 3 — `/plain`.** Two hours.
5. **Day 4 — the first task.** Open all five doors with the right block.
6. **Day 5 — the shelf stack** and the postbox hoop.
7. **Day 6 — phone.** Grab gestures, door icons, object cap, weak-device poster.
8. **Day 7 — tuning.** Mass, bounce, friction, camera spring. This is where the site is won or lost.

One week of coding, but the tuning never quite ends. Be honest with yourself: the feel is the product here.

---

## 11. Rules I will hold the work to

- Everything readable without playing. Click a door, get the text, no throw needed.
- 60 fps with 60 objects on a laptop; 30 fps on a mid phone. Measure, do not guess.
- Fixed timestep physics, so it behaves the same on every machine.
- No flashy particle spam. Two colors plus one accent; the motion is the show.
- `prefers-reduced-motion`: no falling on load, everything already in place, no camera spring.
- `/plain` never breaks.
- A "reset the room" control always on screen.

---

## 12. Open questions for you

1. Do you want your name to be kickable? It is fun, but some people read it as disrespectful to the name. I would keep it.
2. Fight the physics, or gentle physics? Heavy and bouncy reads playful; slow and heavy reads serious.
3. Should the shelf stacking be required to see education, or just an optional path?
4. Is the accent colour red-orange right, or do you want your current blue?
5. Are 12 skill blocks too many to read as a pile? I could cut to 8.

---

## Honest comparison with A

- **Cheapest to make:** C (no models at all) and B (no 3D), close together. C needs more tuning time, B needs audio.
- **Most interactive:** C, clearly. It is playable, not just clickable.
- **Best on a phone:** B, then C, then A.
- **Worst failure mode:** C, if the physics feels bad — then it is a broken toy with no content. A's failure is a slow room. B's failure is "I only saw static".
- **Best for a recruiter in 20 seconds:** A (they see you at your desk), then B.
- **Best for "he is a real developer":** C.
