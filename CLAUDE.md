# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Run the server:**
```bash
npx tsx server.ts
# or
npx ts-node server.ts
```

Server listens on `http://localhost:3000`.

**Type-check without running:**
```bash
npx tsc --noEmit
```

No build step is required — `tsx` compiles TypeScript on the fly. There is no `tsconfig.json`; TypeScript runs with defaults.

No tests are implemented; the `npm test` script is a stub.

## Architecture

This is a bare-bones HTTP server using only Node.js built-ins (`http`, `fs`, `path`) — no framework.

**Entry point:** `server.ts` — handles all routing inline.

**Routing logic in `server.ts`:**
- `GET /` → serves `src/index.html`
- `GET /<file>.js` or `GET /<file>.css` → served from `src/`, with the appropriate `Content-Type` header
- Everything else → 404

**Frontend (`src/`):**
- `index.html` — dark-themed landing page with a "Check server" button
- `main.js` — fetches `/` on button click and displays the HTTP status + response preview
- `styles.css` — dark theme using CSS custom properties (`--bg`, `--card`, `--accent`, `--muted`)

There is no database, authentication, middleware stack, or external runtime dependency.
