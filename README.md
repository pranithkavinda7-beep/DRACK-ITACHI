# DRACK-ITACHI — GitHub Starter

This is Phase 1 of the DRACK-ITACHI Bot Hosting & Management project.

## Important architecture

- GitHub stores the source code and change history.
- GitHub Pages can publish static HTML/CSS/JS only. It cannot run this Express/Node.js backend or keep a WhatsApp bot process alive.
- Deploy this complete project to a Node.js hosting service. The Express server serves the dashboard and its private API from one origin.
- The two bot engines are not connected in this starter. They will be integrated after their source and dependencies are reviewed.

## Requirements

- Node.js 20+
- npm

## Run locally

1. Copy `.env.example` to `.env`.
2. Set a unique `ADMIN_PASSWORD` (at least 12 characters).
3. Set `SESSION_SECRET` to a random value with at least 32 characters.
4. Install dependencies: `npm install`
5. Start: `npm start`
6. Open `http://localhost:3000`

## Hosting environment variables

Set these in the hosting provider's private environment-variable settings:

- `NODE_ENV=production`
- `PORT` (usually supplied automatically by the host)
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `SESSION_SECRET`

Do not upload a real `.env` file or WhatsApp session files to GitHub.

## Current features

- Dark responsive DRACK-ITACHI dashboard
- Admin login and logout
- Login rate limiting
- Authenticated dashboard API
- Engine registry placeholders for DRACK-ITACHI and OCHOVOID

## Not enabled yet

- Starting/stopping/restarting bot processes
- WhatsApp pairing from the dashboard
- Live process logs
- File manager
- Editing bot configuration

Those features require the bot engines to be safely integrated and must not be simulated as working.

## Session storage note

The starter uses Express's default in-memory session store for development. Before production use with multiple instances or persistent sessions, configure a durable session store supported by your chosen host.
