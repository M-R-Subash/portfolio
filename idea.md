# Portfolio ideas — interactive rebuild

Goal: stop being a long page that only scrolls. Make a small world the visitor can move in, touch, and play with. Keep the real content (you, your work, your skills), but change how it is shown.

---

## 1. The problem with the current site

Be honest about why it feels "dumb":

- **One input only.** The visitor scrolls. That is the whole interaction.
- **Everything reveals the same way.** Fade + slide up, 12 times. After the third one, the brain stops caring.
- **The content cannot react to the visitor.** No choices, no surprises, no reason to stay longer than 40 seconds.
- **Nothing is yours.** The scroll-and-fade portfolio is the default. A recruiter has seen 200 of them today.

The fix is not "add Three.js". The fix is: **give the visitor a thing to do.**

---

## 2. Three directions (pick one, do not mix all three)

### Direction A — "The Desk at 3 AM" (my pick)
The site is one dark room. A desk with a few objects, lit by a monitor and a lamp. The visitor moves the mouse to look around a little. Everything is a real thing on the desk, not a section:

| Object | Opens |
| --- | --- |
| The glowing monitor | Your projects |
| A stack of papers | Your experience / CV |
| Sticky notes on the wall | Skills |
| A mug that steams | "About me" |
| A cassette tape | Music you code to |
| The window | The contact form |

Why it works: it is a memory, not a brochure. It is instantly different from any other portfolio. It also naturally holds small tasks (see section 4).

Cost: a real 3D scene needs assets. Low-poly, no textures, one light style. Doable alone.

### Direction B — "The Signal"
The site is a radio / terminal. The visitor tunes into a frequency to hear a story. Each "station" is a part of your life: 98.1 = origin, 101.3 = skills, 104.7 = projects. Static and noise between stations.

Why it works: cheap to build (sound + CSS + canvas 2D noise, no 3D), feels personal, gives the visitor a job (find the station). Great for a "creative dev" image.

Cost: you need audio. Silence must be a valid path too.

### Direction C — "The Playground"
No room, no story. One canvas, and your portfolio is a small physics toy. Your skills are blocks the visitor throws. Your projects are doors that open when the right block hits them. Your name is made of falling letters they can kick.

Why it works: highest interaction per pixel, no art assets needed (shapes and type only), very fast. It reads as "he built a toy for me".

Cost: must be careful not to become a gimmick that hides the content. Content still must be readable.

**Decision:** pick A if you want a warm, memorable, hireable portfolio. Pick C if you want a technical showcase and you are fine with an abstract look. Pick B only if you care about sound design.

---

## 3. Interaction layer (works in any direction)

Ordered by "effect per hour of work":

1. **Mouse parallax with depth.** Not one image moving. 4–6 layers at different depths, each moving by a different amount. Cheap, and it already feels alive. Respect `prefers-reduced-motion`.
2. **Cursor as a tool, not a dot.** Your current dot just follows. Make it *do* things: a ring that locks onto objects, a light that reveals hidden text, a magnet that pulls a button closer. The cursor tells the visitor "this is a place, not a document".
3. **Scroll as camera movement, not as a list.** Instead of sections moving up, the camera flies through one space. The page still scrolls, but what you see is a journey. This is the single biggest "wow" upgrade per line of code. Use `react-three-fiber` + a scroll value driving the camera on a curve.
4. **Objects that respond to hover.** Hover a project card → it lifts, tilts toward the mouse, and the cover image shifts inside the card. 3D tilt on a card is 20 lines and reads as premium.
5. **Reveal with intent.** Stop revealing on scroll. Reveal on *action*: when the visitor opens a drawer, the content inside animates. Nothing appears for free.
6. **A living background.** A star field, a grid that bends, ink that follows the mouse. Must run on a phone at 30+ fps. If it lags, it kills the whole vibe.
7. **Sound, off by default.** One click turns on a soft ambient bed + small click sounds. Never autoplay. Sound makes a 3D space feel twice as real for almost no code.

---

## 4. Small tasks (this is the part you asked for)

Give the visitor 3 short things to do. Each takes 20–60 seconds. Each one **gives something back**: a line about you, a project detail nobody else sees, or an achievement.

**Task 1 — "Find the three hidden objects"**
One small thing is hidden in each area (a key, a photo, a ticket). Hover, click, collect. When all three are found, a drawer opens with a short "why I code" note. Reward = a real story, not a badge.

**Task 2 — "Guess the stack"**
A row of project silhouettes. The visitor drags tech labels (React, Next.js, Three.js, Tailwind) onto each project. Correct answers flip the card and show the real stack and one hard bug you solved. This is your skills section, but played instead of read.

**Task 3 — "The bug hunt"**
A tiny code snippet with one obvious bug. The visitor clicks the wrong line. Correct → confetti and a "you debug faster than me" line. This one is a great hook for recruiters and it is free content about how you think.

**Task 4 — "Build your own card" (optional, long)**
The visitor picks a color, a shape, and a font, and your site generates a small personal card for them, with your contact at the bottom. They can download it. Every share is free marketing.

Task rules:
- Never block the content. A visitor who wants only your CV must get it in 2 clicks.
- One clear hint per task. No dead ends.
- Save progress in `localStorage`, so a return visit continues.
- Nothing must require a keyboard, and nothing must require sound.

---

## 5. What to change in the current layout

Keep: your name, the one-line pitch, projects, experience, contact, dark/light, the scramble text (it is good), the fast load.

Drop or rework:
- The twelve fade-in sections → replaced by one space with a few objects.
- The navbar with 5 links → keep a small corner menu. The main path should not be "read 5 sections".
- The preloader as a logo screen → make it a **loading bar for the 3D scene** ("building the room… 62%"). Then it is honest, not decoration.
- The HUD tracker and the custom cursor → merge into one "tool" cursor that shows hints.

New structure, in order:
1. Boot screen (short, real loading)
2. The scene. No scroll needed for the first 10 seconds. Mouse to look, click to enter.
3. Four "rooms" or "objects": work, skills, story, contact.
4. One task in each room, optional.
5. A plain `?plain=1` page with the same content as normal text. Recruiters and bots get this one, and it is your safety net.

---

## 6. Motion and parallax, done right

- **One physics rule** for the whole site: everything has weight. Use a spring, not a linear tween. Cursor, cards, camera — all the same feel.
- **Parallax layers by depth, not by random speed.** 6 depth bands, each moves by `1/depth`.
- **Scroll-linked camera path.** A curve in 3D. The page scroll height maps 0..1 to a point on the curve. Keep the curve short; long scroll feels slow.
- **Text must stay readable.** If the parallax moves text, the text loses. Move the background, not the sentence.
- **Cut the motion on weak devices.** If `navigator.hardwareConcurrency < 4` or the frame rate drops, turn off the scene and show a beautiful static version.

---

## 7. Technical plan (when we build it)

- **3D:** `three` + `@react-three/fiber` + `@react-three/drei`. You already use Next 16 with React 19, so these fit.
- **Low-poly only.** No big textures. Model in Blender, export `.glb`, keep the whole scene under ~1.5 MB, and load it only when the visitor enters.
- **Motion:** keep Lenis for scroll feel, add `@react-three/drei`'s scroll helpers. Do not add a third animation library — you have enough.
- **Performance budget:** first view under 1.5 s on a normal phone, 60 fps on a laptop, 30 fps minimum on a mid phone. If the scene breaks the budget, cut the scene, not the content.
- **Mobile:** drag to look instead of mouse. No hover-only tasks. Fewer layers, no shadows.
- **Accessibility:** the plain page exists, all tasks have a skip, all motion respects reduced motion.
- **SEO:** the plain page is the indexable one. The 3D scene is progressive.

---

## 8. Build order (so it does not become a 3-month project)

1. Write the plain content page first (`?plain=1`). This is your safety net and your SEO.
2. Pick one interaction and ship it: depth parallax + the tool cursor on the *current* layout. Two days. Feel the difference before you rebuild.
3. Build one room of the 3D scene (the desk) with three objects. One week.
4. Add one task (the bug hunt is the cheapest). Two days.
5. Only then add the other rooms.

If step 3 starts to drag, that is the signal to choose Direction C (shapes only), which needs no modeling at all.

---

## 9. Risks

- **The 3D scene becomes the whole project.** Weaponize the budget in section 7.
- **The vibe eats the content.** A recruiter must find your email in 5 seconds. Test with a stranger.
- **Heavy on phones.** Always have the light version.
- **Tasks feel like chores.** If a task is not fun in 10 seconds, cut it.

---

## 10. One line to keep in mind

> The visitor should leave with a story to tell, not a list they already forgot.

---

## Next step

Tell me the direction (A, B, or C). Then I will write the page plan for that direction only, with the exact sections, the object list, and the asset list you need to model or record.
