# Workspace Designer

An interactive tool for designing a rented workspace: pick a desk, a
chair and accessories, and watch the room update.
Live demo: (https://workspace-designer-rho.vercel.app/)

## What it does

You choose one of two desks and one of two chairs, and toggle a
monitor, a desk lamp and a floor plant. The room preview changes with
each choice, and the total monthly price updates live. "Rent Your
Setup" opens a summary with the itemized list and the total.

## How it works

The preview is a stack of images. The room photo is the background,
and every desk, chair and accessory is a transparent image of the same
size, with the item already drawn in the right place. Each layer is
positioned with `absolute inset-0`, so they all line up exactly and
scale together on any screen size. I chose this over placing items at
coordinates because the items came from different angles and looked
like a collage when positioned separately. The trade-off is that if
an item sits in the wrong spot, I have to fix the image instead of a
number. The stack order lives in one list, and swapping a desk or
chair cross-fades with Framer Motion.

The items, prices, tabs and cards all come from one data file, so
adding an item means adding data, not new UI. Pricing is one function
used by both the bottom bar and the summary, so the two can't
disagree.

## Tech choices

- Next.js (App Router), TypeScript and Tailwind v4: the required stack.
- Framer Motion: fades when items are added, removed or swapped.
- Native `<dialog>` for the summary: the browser handles Escape,
  keeps the page behind it locked and keeps focus inside, so there is
  less custom code to get wrong.
- Vitest and React Testing Library: tests for the pricing logic, the
  selection reducer and the rent flow (the summary opens, shows the
  same total as the bar, and closes with Escape).

## How I built it

I used Claude Code for the code and Gemini for the room and item
images. I decided the scope, made the images (generating them,
removing the backgrounds and cleaning the edges), reviewed each step
in the browser, and asked for fixes when things looked off, for
example the shadows and the edge fringes. I worked in small tasks:
setup, layout, summary, tests.

## What I'd improve with more time

1. Arrow-key navigation in the tabs, to follow the standard
   accessible pattern.
2. Respect "reduce motion" system settings for the fades.
3. Preload every layer, so the first time an accessory is turned on
   has no flash.
4. Shareable setups through the URL, and real-browser tests with
   Playwright for the dialog's focus behavior.
5. Improve the quality of item images in the main scene and thumbnails,
   and remove leftover background pixels.

## Run it locally

    yarn install
    yarn dev
    yarn test
