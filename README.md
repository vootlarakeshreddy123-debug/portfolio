# Vootla Rakesh Reddy: portfolio

A single-page React and TypeScript portfolio with GSAP, ScrollTrigger and Lenis.
Published at <https://vootlarakeshreddy123-debug.github.io/portfolio/>.

## Run locally

Requires Node.js 20 or newer (the deployment workflow uses Node 20).

```bash
npm install
npm run dev       # http://localhost:3000/portfolio/
npm run lint      # TypeScript type check
npm run build     # production files in dist/
npm run preview   # serve the production build
```

There is no `package-lock.json` yet. The first `npm install` creates one; commit it.

## Structure

```
src/
  sections/     Hero, About, Skills, Projects, Education, GitHub, Contact
  components/   Navbar, Footer, intro, project cards, 3D hero object, split text, scroll rail
  animations/   GSAP setup, intro, opening sequence, scroll reveals and effects, project row
  hooks/        smooth scroll, animation lifecycle, pointer effects, progress, GitHub list
  data/         all text, skills, projects and the vector lettering
  styles/       design tokens and one stylesheet per area
  assets/       fonts, portrait, project screenshots
```

## Editing content

- Profile, navigation and first-page highlights: `src/data/profile.ts`
- Skills: `src/data/skills.ts`
- Projects: `src/data/projects.ts`. Set `liveUrl` only for a demo you have opened and checked.
  The entry with `spotlight` is shown as the large featured card, the next two as feature rows,
  and the rest under "More projects".
- Resume: replace `public/resume.pdf`
- Portrait: replace `src/assets/images/portrait.webp` (1000 x 1276, transparent background)
  and `portrait-640.webp`. The layout is tuned to this shape.
- "RAKESH", "REDDY" and the signature are vector outlines in `src/data/lettering.ts`,
  so changing the name there is not a text edit.

## First page layout

The desktop first page is drawn on a 1440 x 900 canvas. The CSS variable `--u` in
`src/styles/hero.css` is one design pixel scaled to the screen. Below 1024px wide, and on
portrait tablets, the same elements are stacked.

## Motion

All GSAP work is created inside `gsap.matchMedia`, so it is reverted on unmount and when
the screen size or motion preference changes. Lenis runs on the GSAP ticker.

| Feature | Where | When it runs |
| --- | --- | --- |
| Intro | `components/Intro.tsx` | Once per browser session. Any key, click or scroll skips it. Not shown on deep links. |
| Opening sequence and hero depth | `animations/heroTimeline.ts`, `hooks/useHeroDepth.ts` | Depth follows a mouse at 1024px and wider |
| 3D wireframe object | `components/HeroObject.tsx` | Plain WebGL, loaded separately, 1024px and wider |
| Scroll reveals and section effects | `animations/scrollReveals.ts`, `scrollEffects.ts` | All screens |
| Sideways project row | `animations/horizontal.ts` | At least 1024 x 700; otherwise a grid |
| Card tilt and magnetic buttons | `hooks/useInteractions.ts` | Mouse or trackpad |
| Section jumps | `hooks/scrollController.ts` | A short curtain covers long jumps |

With "reduce motion" on, there is no intro, smooth scrolling, 3D object or animation.

Back, Forward and reload return to the previous scroll position. The position is kept in
`history.state`.

## IPL auction project

Its card has no screenshot and no live demo link. The graphic is a labelled illustration.
Make sure the repository is public so the GitHub link works for visitors. Add `liveUrl`
only after checking a deployment.

## Contact form

The form opens a prepared draft in the visitor's email app. It sends and stores nothing.

## GitHub list

The list is requested from the public GitHub API in the visitor's browser. If the request
fails, for example because of rate limits, a fixed list from `src/data/projects.ts` is shown.

## Deployment

Pushing to the default branch runs `.github/workflows/static.yml`, which builds the site and
publishes `dist/` to GitHub Pages. The base path is `/portfolio/` (see `vite.config.ts`).

## Credits

Inter and Lora are included with their licences in `src/assets/fonts/`. The first-page
lettering is derived from TeX Gyre Termes, Inter and TeX Gyre Chorus.
