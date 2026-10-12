@AGENTS.md

# Project: Workspace Designer (Desent developer challenge)

## What this is

An interactive workspace designer: users pick a desk, a chair and
accessories, see a live visual preview, and get a summary view with the
monthly total. Timebox: polished MVP over half-finished ambition.

## Must-haves

- Select a desk (min. 2 options) and a chair (min. 2 options)
- Add accessories (monitor, lamp, plant)
- Preview updates visually on every change
- Summary/"checkout" view of the selected setup
- Deployed on Vercel, code on GitHub

## Stack and conventions

- Package manager: YARN. Never use npm or npx to install; never create
  package-lock.json. Use `yarn add`, `yarn dev`, `yarn build`, etc.
- Next.js App Router, TypeScript (strict), Tailwind v4 (config in CSS)
- Framer Motion for animation. No other UI/state libraries unless asked.
- State: one useReducer in lib/useWorkspace.ts holding
  { deskId, chairId, accessoryIds }. The reducer is a pure exported
  function. No Redux/Zustand.
- Pricing: one helper in lib/pricing.ts (getSetupSummary, formatPrice)
  used by the bottom bar and the summary dialog. Don't duplicate it.
- Prettier is the source of truth (single quotes, semis, 80 cols).
  Run `yarn format` and `yarn lint` before finishing a task.
- Always run `yarn type-check`, `yarn build` and `yarn test` before
  saying done.
- Use `clsx` + `tailwind-merge` (lib/cn.ts) for conditional classes.
- Tests: Vitest + React Testing Library. Test logic and the rent flow,
  not styling, images or animations.

## Preview design

- The scene is a stack of full-canvas layers. background.webp is the
  room, and every desk, chair and accessory in public/scene/ is a
  transparent .webp with the SAME pixel size (1024x1024) as the
  background, with the item already drawn in place.
- WorkspacePreview stacks the layers at `absolute inset-0` in the
  order defined by LAYER_ORDER in data/products.ts. There is no slot
  or position maths. To move an item, edit its image.
- Swapping a desk or chair cross-fades via AnimatePresence keyed by
  item id. Accessories fade in and out.
- Every item (name, price, image, thumbnail focus point, shadows) lives
  in data/products.ts. Tabs, cards, layers and the total are driven by
  that data, so adding an item means adding data.
- Thumbnails are cropped from each item's own full-canvas image using
  its focus point. There are no separate thumbnail files.
- Grounding: per-item contact shadows (data) plus a CSS drop-shadow
  (--preview-item-shadow in globals.css). The "d" key shows a shadow
  guide overlay in dev builds only.
- Summary view: native <dialog> opened with showModal(), in
  components/SummaryDialog.tsx. Escape closes it, and focus returns to
  the Rent button.
- Any new image layer must match the background's dimensions exactly.

## Working rules

- Plan first for multi-file changes; keep diffs small and reviewable.
- One feature per task. Stop after each so I can review.
- Do not git commit or push unless I ask.
- Do not add dependencies without asking.
- Explain non-obvious choices briefly.
