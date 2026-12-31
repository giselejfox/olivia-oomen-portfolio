# Olivia Oomen portfolio

## Rules

- Make every new layout on its own branch, never on the live branch (`main`).
- Show Olivia desktop and phone widths before calling a layout done.
- Never publish to the live site until Olivia says "push it live".

## Layout conventions

- Wrap page content in the `page-container` class, not Bootstrap's `container`, so text lines up with the name in the navbar on phones. The margin is `--page-margin` in `src/app/globals.css`.

## How publishing works

- The live site is https://www.oliviaoomen.com, hosted on Vercel.
- Vercel is connected to GitHub (`giselejfox/olivia-oomen-portfolio`). Anything pushed or merged to `main` goes live automatically, so treat that as publishing.
- Pushing any other branch creates a separate Vercel preview and does not change the live site.

## Running it locally

- Start the `portfolio` server from `.claude/launch.json` (http://localhost:3001).
- Project content comes from Contentful. The keys are in `.env.local`, which must never be committed.
