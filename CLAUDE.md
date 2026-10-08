# Project: Workspace Designer (Desent developer challenge)

## What this is

An interactive workspace designer: users pick a desk, a chair and
accessories, see a live visual preview, and get a summary/checkout view.
Timebox: polished MVP over half-finished ambition.

## Must-haves

- Select a desk (min. 2 options) and a chair (min. 2 options)
- Add accessories (monitors, lamp, plant, etc.)
- Preview updates visually on every change
- Summary/"checkout" view of the selected setup
- Deployed on Vercel, code on GitHub

## Stack and conventions

- Package manager: YARN. Never use npm or npx to install; never create
  package-lock.json. Use `yarn add`, `yarn dev`, `yarn build`, etc.
- Next.js App Router, TypeScript (strict), Tailwind v4 (config in CSS)
- Framer Motion for animation. No other UI/state libraries unless asked.
- State: one React state object (deskId, chairId, accessoryIds) via
  useState or useReducer. No Redux/Zustand.
- Prettier is the source of truth (single quotes, semis, 80 cols).
  Run `yarn format` and `yarn lint` before finishing a task.
- Always run `yarn type-check` and `yarn build` before saying done.
- Use `clsx` + `tailwind-merge` for conditional classes.

## Preview design

- Fixed-aspect container (relative aspect-[4/3]) with absolutely
  positioned layers: floor, desk, chair, accessories.
- Accessories go in predefined slots defined as percentages
  (left/top/width), so the scene scales on mobile.
- All desks share the same width so slots work for every desk.
- Art: simple flat, front-on SVGs in public/items/, consistent style.
  Start with labeled placeholder boxes before drawing any SVG.

## Working rules

- Plan first for multi-file changes; keep diffs small and reviewable.
- One feature per task. Stop after each so I can review.
- Do not git commit or push unless I ask.
- Do not add dependencies without asking.
- Explain non-obvious choices briefly. I must be able to explain this.
