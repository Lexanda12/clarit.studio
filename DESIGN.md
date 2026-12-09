# DESIGN.md — eniolaalex.com

## Intent
Design engineer portfolio. Tinloof's shell (fixed sidebar, content column,
info panel) carrying Sebiomo's personality (plain-spoken intro, availability,
local time, "currently building" rows with real metrics). The site is the proof.
Text-first. Links to live products and GitHub do the showing.

## Principles
1. Every project has a live link or a repo. No exceptions.
2. One raw screenshot per project, no mockup sets, no device frames.
3. Information before decoration. Nothing animates to impress.
4. Person-first: this site is Alex, not a studio.

## Layout
[200px fixed sidebar] [flex-1 content, text max 720px, centred] [260px fixed info panel]
- Under 768px: sidebar becomes a top bar, info panel moves inline below the content.
- Only the content column scrolls.
- Routes: / (intro + selected work), /work/[slug], /about. Contact is Copy email, no form.

## Tokens
Variable names match the existing components, so both themes work everywhere.

```css
:root, [data-theme="dark"] {
  --bg-base:        #0c0c0c;
  --bg-sidebar:     #111111;
  --bg-panel:       #111111;
  --bg-hover:       #161616;
  --border:         #1e1e1e;
  --text-primary:   #ededed;
  --text-secondary: #a0a0a0;
  --text-muted:     #7a7a7a;
  --status:         #22c55e;
  --sidebar-width:  200px;
  --panel-width:    260px;
}
[data-theme="light"] {
  --bg-base:        #fafaf8;
  --bg-sidebar:     #f3f3f0;
  --bg-panel:       #f3f3f0;
  --bg-hover:       #ecece8;
  --border:         #e6e6e2;
  --text-primary:   #141414;
  --text-secondary: #5c5c5c;
  --text-muted:     #74746f;
  --status:         #16a34a;
}
```
- No brand accent. Colour comes only from the status dot and, on case pages, the work itself.
- --text-muted is for labels and metadata only. It must stay legible (4.5:1 minimum).

## Theme
- Light, dark and system, as three small icons at the bottom of the sidebar (Tinloof's pattern).
- Default to system. Use next-themes with no flash on load. No theme transition animation.
- Screenshots ship in light and dark pairs. The page swaps to the matching one.

## Type
- Geist Sans for everything, Geist Mono for labels, metadata, time and index numbers (next/font).
- UI text 13px / 1.5. Body 14px / 1.7.
- Intro statement 20px / 1.5, weight 300 to 400, --text-secondary (Sebiomo's signature).
- Name 24px / weight 600. Labels 11px mono, uppercase, +0.08em, --text-muted.
- Nothing above 24px.

## Components
- Sidebar: name, "Design Engineer", nav (Index, About), Copy email, theme toggle.
- StatusBadge: green dot + "Available for work". Controlled by one config value.
- LocalTime: Lagos time and city, client-rendered to avoid hydration mismatch.
- CopyEmail: copies the address, button text changes to "Copied" for 1.5s.
- LinkPills: GitHub, LinkedIn, Figma, X. Mono 12px, 1px border, ↗ on external.
- ProjectRow: index (01), title ↗, descriptor, right-aligned metric.
  Example: "01  Precision ↗  Dermatology platform  400+ patients"
- InfoPanel: label/value pairs, page-aware.
  Home: Availability, Location, Focus, Contact, Links.
  Project: Year, Role, Stack, Live ↗, GitHub ↗.
- ProjectEntry: inline accordion with mono labels, 720px max.
- ProofFrame: single screenshot, 1px border, 4px radius, no shadow, theme-swapped.
- MetricStat: number + label, only with real figures.

## Home composition
Intro statement ("Design engineer. From Figma to production."), then status and local time,
then "Selected work" as ProjectRows (3 to 4), then link pills.
No hero image, no client logo row.

## Case study composition
Facts (info panel) → Problem → What I did → Decisions → Outcome (real numbers) →
ProofFrame → Live and GitHub links. Text-first, under two minutes to read.

## Interaction
- Motion is subtle and functional: colour 150ms, accordion height up to 350ms,
  icon rotation, short staggered reveal in opened panels. No scale, no parallax,
  no scroll reveals. Off under prefers-reduced-motion.
- External links ↗, underline on hover.
- Respect prefers-reduced-motion. Visible focus ring on all interactive elements.

## Copy rules
First person, direct, specific. Real numbers only. Banned: passionate, crafting,
transformative, solutions, unlock.

## Phase 2 (not v1)
"Ask me anything" assistant, contributions graph, writing section.
