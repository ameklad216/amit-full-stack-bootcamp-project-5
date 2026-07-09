# AGENTS.md

Tech stack for this project is already decided — do not re-ask:

- **Runtime:** Node.js
- **Framework:** Express.js
- **Templating:** EJS
- **HTTP client:** Axios
- **Styling:** Bootstrap 5 (CDN, no npm package)
- **API:** NewsAPI.org (requires `API_KEY` in `.env`)
- **Env config:** dotenv

## Entrypoint

- `server.js` — Express app, configures EJS views, static files, and routes.

## Commands

| What | Command |
|------|---------|
| Production | `npm start` (or `node server.js`) |
| Dev (auto-restart) | `npm run dev` |
| Install deps | `npm install` |

Routes: `GET /` (dashboard), `GET /?q=<keyword>` (search filtered).

## Project layout

- `routes/news.js` — Axios fetch from NewsAPI, search logic.
- `views/` — EJS templates: `index.ejs` (dashboard), `error.ejs`, `partials/`.
- `public/` — static assets (custom CSS if any).
- `.env` — `API_KEY=...` (gitignored).
- `.env.example` — template without real key.

## Startup order

1. `npm install`
2. Copy `.env.example` → `.env`, add real NewsAPI key
3. `npm start`
4. Open `http://localhost:3000`

## Style conventions

- Bootstrap classes for layout; minimal custom CSS.
- Server-side rendering: all API calls happen in route handlers, JSON is never sent to the client.
- Search: form `GET` to `/` with `q` query param; server re-fetches from NewsAPI.

## Commit discipline

- Do not commit until user explicitly asks.
- Use conventional commit style (`feat:`, `chore:`, `fix:`).
