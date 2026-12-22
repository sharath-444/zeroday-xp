# ZeroDay XP

A portfolio you walk into. The page opens on a 3D bedroom at dusk; click the old computer and the camera pushes in until the CRT fills the view, where a Windows-XP-style desktop (built in three.js) holds the résumé, projects, interactive terminal, music, games, and a guestbook.

**Live:** https://zeroday-xp.vercel.app/room · **Desktop only:** https://zeroday-xp.vercel.app/

Portfolio of **D V Sharath Chandra** (Cybersecurity Enthusiast · Aspiring Network Engineer · DevOps).

## What is in it

**The room**
- A pre-rendered 3D bedroom you can move through: click the computer and a 48-frame push-in carries you to the monitor.
- The live desktop runs on the CRT monitor glass. Nothing leaves the room.
- Interactive objects: the boombox plays music, custom wall posters open full-size in a lightbox, the lanyard opens the résumé, the lamp switches off/on (dimming the room and wall posters in sync), and about two dozen other objects answer back with a secrets counter.
- "In a hurry?" panel for recruiters: summary, résumé viewer, email, GitHub, LinkedIn, and featured projects. No booting required.
- Personal links (`/hi/<company>`): the sticky note on the monitor greets that company by name.

**The desktop**
- XP-style shell: boot, login, Start menu, taskbar, draggable windows with soft 3D shadows, voxel icons over a grassy hill.
- Interactive **Terminal** (`sharath@xp`) with `whoami`, `ls`, `cat`, `projects`, `skills`, `education`, `certs`, `open`, animated `ping` & `nmap`, `ssh`, `ifconfig`, `neofetch`, `matrix` rain, Tab autocomplete, and command history.
- Résumé viewer (print/PDF ready), project explorer (**Sharath Explorer**) with dedicated project pages and cover art, About Me with photo & highlights, Mail form (`mailto:` fallback), Notepad, Paint, Recycle Bin, and Guestbook.
- Seven built-in games: Mines, Solitaire, Pinball, Grass Snake, Inbox Zero, Reversi, Headline Rush.
- Run box with secret commands and a time-of-day switcher (day / sunset / night).
- Admin page (`/admin`): projects, recruiter links, guestbook approval, and visit log.

## How the room works

The room is not lit in real time in the browser. It uses two pre-rendered Blender (Cycles) viewpoints — the chair (`projA`) and a close-up in front of the monitor (`projB`) — projected back onto the real room geometry (a Draco-compressed mesh, `room.glb`), so the camera can drift with real parallax.

To avoid thin seams during camera motion, the push-in transition plays a pre-rendered 48-frame video behind the live layers (CRT screen, handwritten notes, custom 3D wall posters, fairy-light glow, dust in the sunbeam) while the camera follows the matching path. Once parked in front of the monitor, the live site is overlaid directly on the CRT glass as an iframe sized to the projected screen corners.

## Layout

```text
site/            the website (static files + Vercel serverless functions)
  index.html, main.js, world.js, shell.js, wm.js   XP desktop (three.js r187, plain ES modules, no bundler)
  apps/          one module per window: terminal, resume, projects, browser, about, contact, music, games, guestbook ...
  room/          3D room page: room.js, renders, mesh, push-in videos, custom wall posters (room/art/)
  data/          site.json, profile photo, project covers, playlist snapshot
  lib/           structured résumé data, icons, sound, boot, site loader
  api/           Vercel serverless functions (site data, contact, Spotify, links, guestbook, visits, admin)
  admin/         admin dashboard
  dev/           local dev server (server.mjs)
```

## Run it locally

```bash
cd site
node dev/server.mjs        # http://127.0.0.1:7500  (3D room at / and /room, admin at /admin)
```

No install step is required for the front end. Useful query flags:
- `/?desktop` — skips boot and login screens
- `/?open=terminal` — opens a window directly (`resume`, `projects`, `about`, `contact`, `music`, `snake`, `mines`, `typer`, etc.)
- `/?open=project:cicd-pipeline` — opens a specific project directly

## Hosting

Configured for Vercel (`site/vercel.json`): set **Root Directory** to `site` in Vercel project settings. Static files plus serverless functions live in `site/api/`. Environment variables for full backend features:
- Required for admin/persistence: `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`
- Optional: `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`

Routing serves the 3D room at both `/` and `/room`, while query-flagged URLs (`/?desktop`, `/?open=...`, `/?room=1`) serve the XP desktop directly so the CRT iframe never loops.

## Credits

Original 3D room concept, pre-rendered Blender room assets, and XP-style desktop architecture created by **Kshitiz "Kayzee" Mittal** — [lefotugrapher/kayzee-xp](https://github.com/lefotugrapher/kayzee-xp).

Adapted, customized, and extended for **D V Sharath Chandra** (`ZeroDay XP`) with personal portfolio data, DevOps/networking/cybersecurity projects, interactive Terminal app, custom wall posters, and unified Vercel routing.
