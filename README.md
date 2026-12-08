# sushantaryal.com

My personal portfolio, built two ways: a fast classic site for skimming, and a 3D game where you run a robot across floating islands to find the same content.

**Live:** [sushantaryal.com](https://sushantaryal.com) · [Classic portfolio](https://sushantaryal.com/classic) · [Interactive 3D portfolio](https://sushantaryal.com/interactive)

![The interactive portfolio's title screen: floating islands with bridges, a clock tower and career monoliths behind the name "Sushant Aryal"](docs/screenshots/interactive-title.jpg)

## What's here

| Route | What it is |
| --- | --- |
| [`/`](https://sushantaryal.com) | Landing page. Pick the classic site or the game. |
| [`/classic`](https://sushantaryal.com/classic) | A one-page portfolio: experience, projects, research, awards, skills, education and a contact form. Prerendered to static HTML, so it loads fast and reads well to search engines. |
| [`/interactive`](https://sushantaryal.com/interactive) | **The Archipelago**, a third-person 3D game. Each of the 9 islands holds part of the portfolio. Works with a keyboard, a gamepad or touch. |

<table>
  <tr>
    <td><img src="docs/screenshots/interactive-play.jpg" alt="The robot at the spawn island, with 3D name letters, bridges and the career island ahead"></td>
    <td><img src="docs/screenshots/classic.jpg" alt="The classic portfolio's hero section: AI/ML Engineer, GPA 4.0, graduating May 2027"></td>
  </tr>
  <tr>
    <td align="center"><sub>The Archipelago: walk up to a landmark to read it</sub></td>
    <td align="center"><sub>Classic portfolio</sub></td>
  </tr>
</table>

## The Archipelago

You start on the spawn island and cross rope bridges to the others: About Grove, Skill Crystals, Career Monoliths, Project Arcade, the Observatory (research), the Academy (education), the Signal Tower (contact) and the Trophy Summit (awards). Walk up to a landmark and press <kbd>E</kbd> to open its panel.

Along the way there are 37 data shards to collect, 11 achievements, jump pads, a minimap and a full map with fast travel. Progress is saved in the browser.

| Action | Keyboard | Gamepad | Touch |
| --- | --- | --- | --- |
| Move | <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> or arrow keys | Left stick | On-screen joystick |
| Jump, double jump | <kbd>Space</kbd> | A | Jump button |
| Dash | <kbd>Shift</kbd> or <kbd>K</kbd> | B or X | Dash button |
| Read a landmark | <kbd>E</kbd> or <kbd>Enter</kbd> | Y | Tap it |
| Map, pause | <kbd>M</kbd>, <kbd>Esc</kbd> | Select, Start | Menu buttons |

## Engineering highlights

- **Physics-based character controller.** The robot uses Rapier's kinematic character controller on a fixed 60 Hz step, and the rendered position is interpolated between steps, so movement looks smooth at any refresh rate. Jumps have coyote time and input buffering so they feel forgiving, plus a double jump and a dash with a cooldown.
- **Adaptive quality.** On load, the game picks a low, medium or high tier from device hints: CPU cores, memory and the GPU name. During play it measures the frame rate and steps down if a device can't keep up. It only ever steps down, after an earlier version flip-flopped between tiers on 60 Hz phones. Low tier turns off post-processing and real-time shadows.
- **No audio files.** Every sound effect and the ambient music are synthesized at runtime with the Web Audio API, through a compressor and a generated reverb.
- **Procedural world.** Island meshes are generated in code from seeded noise: a vertex-coloured grass cap over a jagged rock underside, merged into one geometry per island.
- **Never a dead end.** If the browser has no WebGL, or the game crashes, an error boundary swaps in a static version with the same content. The 3D code is lazy-loaded, so visitors to the classic site never download it.
- **Fast first paint and SEO.** A post-build script bundles the React app with esbuild and renders `/` and `/classic` to static HTML, with each route's title, description and Open Graph tags baked in. The site also ships a sitemap and an [`llms.txt`](https://sushantaryal.com/llms.txt) summary for AI search tools.
- **One source of truth for content.** All game copy lives in [`src/interactive/content.js`](src/interactive/content.js), and the no-WebGL fallback renders from the same file, so the two can't drift apart.

## Tech stack

- **Frontend:** React 18, React Router, Tailwind CSS, Framer Motion
- **3D:** three.js, React Three Fiber, drei, Rapier physics, postprocessing (bloom, ambient occlusion, SMAA)
- **Audio:** Web Audio API
- **Build and hosting:** Create React App, esbuild prerendering, Vercel
- **Forms:** Formspree

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/aryalsushant/alt-portfolio.git
cd alt-portfolio
npm install
npm start          # dev server at http://localhost:3000
npm run build      # production build, then prerenders / and /classic
```

## Project structure

```
src/
  pages/           Landing page, classic portfolio and two unlisted QR-code pages
  components/      Sections of the classic portfolio (Hero, Experience, Projects, ...)
  interactive/     The 3D game, lazy-loaded at /interactive
    content.js     All of the game's text, projects and links
    game/core/     Island layout, game state, events, quality tiers
    game/player/   Character controller, robot model, follow camera
    game/world/    Islands, bridges, foliage, landmarks, collectibles
    game/fx/       Particles and the post-processing stack
    game/audio/    Synthesized sound and music
    game/ui/       Title screen, HUD, minimap, panels, map, touch controls
scripts/           Post-build prerendering
```

[`src/interactive/README.md`](src/interactive/README.md) covers the game in more detail, including how to add a project or an island.

## About me

I'm a computer science student at the University of Southern Mississippi (4.0 GPA, graduating May 2027) and an AI engineer. I've interned at Gift of Life Marrow Registry, Lumibot and Delta Health Alliance, and was a Break Through Tech AI Fellow at Cornell Tech. I've also co-authored [a paper on LLM-based vulnerability repair](https://arxiv.org/abs/2609.26749) and contributed to [Backstage](https://github.com/backstage/backstage), the CNCF developer portal.

- **Portfolio:** [sushantaryal.com](https://sushantaryal.com)
- **LinkedIn:** [linkedin.com/in/sushant-aryal](https://www.linkedin.com/in/sushant-aryal/)
- **Email:** [sushantaryal05@gmail.com](mailto:sushantaryal05@gmail.com)
