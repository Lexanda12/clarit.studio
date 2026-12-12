# CLAUDE.md — eniolaalex.com

## What this is
Personal design engineer portfolio for Eniola Alex (Alex), Lagos.
It replaces clarit.studio. The full design spec is DESIGN.md: follow it.
Goal: get hired for remote Design Engineer roles, any industry.

## Hard rules for the agent
- Work ONLY on the branch portfolio-v2. Never commit or push to main.
- Do only what the current step says. No extra files, no refactors.
- Never delete files unless the step tells you to.
- Never rewrite copy. Use text exactly as given.
- No task.md or walkthrough.md files in the project.
- After each step, report: files changed, errors, dev server status.
- After each step passes npx tsc --noEmit, commit to portfolio-v2 with a
  short message describing the step. Never push. Never commit to main.

## Stack
Next.js 16 App Router, TypeScript strict (no `any`), Tailwind + CSS variables,
Geist via next/font, next-themes, Sanity (projects), Vercel.

## Layout
[200px sidebar] [content, text max 720px, centred] [260px info panel]
Under 1100px the right panel hides. Under 768px the sidebar becomes a sticky top bar.
Route groups: app/(site) = portfolio, app/studio = Sanity (isolated).
Routes: /home (home), / and /about (design), /research (research), /impact (impact). Worlds are listed in lib/site.ts.
Projects open inline on the home page. No project detail pages.

## Domains
proxy.ts serves each world at "/" of its own host (a rewrite, not a redirect):
- eniolaalex.com = /home
- design.eniolaalex.com = / and /about
- research.eniolaalex.com = /research
- impact.eniolaalex.com = /impact
A world's path on the wrong host gets a 308 redirect to the right one.
localhost and *.vercel.app use the plain paths, with no rewriting.
Links between worlds go through the helper: worldHref() in lib/site.ts, used by components/layout/WorldLink.tsx. Never hardcode a link to another world.

## Theme
Light, dark and system. Default: system. next-themes with attribute="data-theme".
All colours come from CSS variables in app/globals.css. Never hardcode hex in components.
Screenshots come in light and dark pairs: public/precision/light and public/precision/dark.
Exception: lib/og.tsx (used by every opengraph-image.tsx) hardcodes the dark-theme hex values, because the image generator can't read CSS variables. Keep them in sync with app/globals.css.

## Site config
Email, availability and links live in lib/site.ts only. Components read from there.

## Env
GITHUB_TOKEN=

## Copy rules
First person, direct, real numbers only.
Banned: passionate, crafting, transformative, solutions, unlock.

## Interaction
Motion is subtle and functional only: 150ms colour transitions, accordion
height up to 350ms, icon rotation and a short staggered reveal inside an
opened panel. All motion turns off under prefers-reduced-motion.
No scroll reveals, parallax, custom cursor or entrance animations.
Exception: the research vision block plays a one-time entrance (branch lines fade in, the skin health underline draws itself, the dot pulses). Keep it, and keep it off under prefers-reduced-motion.
Visible focus rings.
