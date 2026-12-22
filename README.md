# Sharath XP

Interactive 3D room and Windows-XP-style desktop portfolio for **D V Sharath Chandra** — Cybersecurity Enthusiast, Aspiring Network Engineer, and DevOps learner.

## Run locally

```bash
node dev/server.mjs
```

Then open:
- Desktop: `http://127.0.0.1:7500/`
- 3D Room: `http://127.0.0.1:7500/room`
- Admin Panel: `http://127.0.0.1:7500/admin` (default dev password: `sharath-dev`, override with `ADMIN_PASSWORD`)

Useful query flags:
- `/?desktop` — skip boot and login screens
- `/?open=resume` — open résumé directly (`about`, `projects`, `contact`, `games`, `notepad`, `paint`, `snake`, `mines`, `solitaire`, `pinball`, `reversi`, `typer`, `inbox`)
- `/?open=project:cicd-pipeline` — open a specific project directly

## Features

- **3D Room (`/room`)**: Interactive desk environment with a CRT monitor running the live desktop portfolio, interactive objects, and an "In a hurry?" recruiter summary card.
- **XP-style Desktop (`/`)**: Boot screen, login screen, Start menu, taskbar, draggable/resizable windows, time-of-day switcher (day / sunset / night).
- **Portfolio Apps**: About Me (with photo & highlights), My Resume (print/save ready), My Projects & Sharath Explorer (with project detail pages and cover images), Contact Me (mail form with `mailto:` fallback), Notepad, Paint, Recycle Bin, Guestbook.
- **Built-in Games**: Mines, Solitaire, Pinball, Grass Snake, Inbox Zero, Reversi, Headline Rush.

## Hosting

Configured for Vercel (`vercel.json`) with static assets and serverless API routes in `api/`. For local development, `dev/server.mjs` serves all static files and API routes with zero build step.
