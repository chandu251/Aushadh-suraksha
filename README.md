# Aushadh Suraksha

Aushadh Suraksha helps people look up medicine disposal guidance using a curated local medicine catalogue and CDSCO guidance. It also offers an optional photo label scan, a collection point locator prototype, and English, Telugu, and Hindi interface text.

> This project provides disposal information for education. It is not medical advice. The collection map is a prototype; check locations and acceptance rules with the facility before travelling.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 8 |
| Styling and icons | Tailwind CSS 4, Lucide React |
| Backend | Node.js 22.18+ and Express 4, written in TypeScript |
| Medicine search and classification | Curated TypeScript data files shipped with the app |
| Photo label extraction | Google Gemini API using `@google/genai`; the key stays on the server |
| Database | None. The current catalogue and guidance are version-controlled static data |

The Express server serves both the built frontend and `/api` endpoints. This keeps the browser and API on one origin, so the deployed app does not need cross-origin CORS configuration.

## Features in this repository

- Typed medicine search with matching against the local catalogue and cautious handling of unknown or ambiguous names.
- Disposal status and instructions based on the included CDSCO annexure and medicine data.
- Optional photo upload for extracting visible label text with Gemini, followed by a match against the local medicine catalogue.
- English, Telugu, and Hindi interface translations.
- Home, Home vs Hospital, Collection Map, Annexures, Official Guidance, and About routes. Express serves the SPA entry point for direct route visits and refreshes.
- A collection locator prototype and local SVG assets.

The current app accepts medicine **images** for label scanning. It does not implement document upload/OCR. Image analysis requires `GEMINI_API_KEY`; typed search does not. The image is sent from the server to Google's Gemini API for text extraction and is not stored by this application. Do not upload patient records or images containing personal information.

## Requirements

- Node.js 22.18.0 or later (the project uses Node's built-in TypeScript type stripping for `server.ts`).
- npm.
- A Gemini API key only if photo label extraction is needed.

## Run locally

```powershell
npm ci
Copy-Item .env.example .env
```

Open `.env` and set `GEMINI_API_KEY` if you want photo search. Do not add the real value to Git. Then start the development server:

```powershell
npm run dev
```

Open <http://localhost:3000>. Typed medicine search works without a Gemini key. The server reads `.env` when it starts, so restart after changing it.

## Build and run the production version locally

```powershell
npm ci
npm run lint
npm run build
$env:NODE_ENV = 'production'
$env:PORT = '3000'
npm start
```

Open <http://localhost:3000>. The production server binds to `0.0.0.0`, reads `PORT`, serves `dist/`, and returns the SPA entry page for application routes. `npm run build` creates the production frontend; `npm start` serves that build and the API.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | For photo scanning | Server-side key used by the medicine photo label extraction endpoint. Keep it in the host's secret/environment settings. |
| `PORT` | Supplied by host | HTTP listening port. Defaults to `3000` locally; Render supplies its own value. |
| `NODE_ENV` | `production` when deployed | Enables Express static hosting of the Vite build. |

See [.env.example](.env.example) for the variable names without a credential.

## Deployment

### GitHub Pages (static demo)

The `Deploy to GitHub Pages` workflow builds this repository at `/Aushadh-suraksha/`, creates a `404.html` SPA fallback, and deploys `dist/` when changes reach `main`. In the GitHub repository, open **Settings → Pages** and set the source to **GitHub Actions**. The expected URL is <https://chandu251.github.io/Aushadh-suraksha/>.

GitHub Pages hosts only the frontend. Typed medicine search, bundled catalogue data, translations, and local UI routes work from the static build. Photo scanning needs the Express backend and Gemini key, so the Pages build shows a message directing the user to typed search. Use Render for the full-stack version.

### Recommended: Render Web Service

This app is one Express web service that serves both Vite's static build and API routes. Render's Node web service fits this architecture without splitting the frontend and backend.

1. Push this repository to your Git provider following the upload steps below.
2. In Render, create a **New > Web Service**, connect the repository, and select its default branch.
3. Set **Runtime** to Node and use:
   - **Build command:** `npm ci && npm run build`
   - **Start command:** `npm start`
   - **Health check path:** `/api/health`
4. Set `NODE_ENV` to `production` and add `GEMINI_API_KEY` as a secret environment variable. Do not put the key in the repository or build output.
5. Deploy. Render assigns a public `onrender.com` address. Check `/api/health`, then visit each route listed below directly.

No database service or persistent disk is required by the current implementation. Catalogue edits are code/data changes and become available with the next deployment. Do not configure a `DATABASE_URL` for this version.

## Application routes

- `/` — medicine search and home page
- `/home-vs-hospital` — household and healthcare-facility guidance
- `/collection-map` — collection locator prototype
- `/annexures` — annexure reference data
- `/official-guidance` — official guidance links/content
- `/about` — project information

## Data and deployment notes

- Catalogue, annexure, and translation data live in `src/data/` and are included in the build. There are no user accounts, user uploads, or application records persisted to a database.
- A deployment remains self-contained because the app data is static and shipped with the source. Updates to it are deployed with the code.
- The photo endpoint checks MIME type and encoded size (about 6 MB image data) before calling Gemini. Keep provider quotas and billing limits appropriate for a public demo.
- Browser requests use the relative same-origin path `/api/extract-medicine-from-photo`; production code does not call a hardcoded localhost API.
- `src/assets/` contains the local hero SVG. The Vite build config copies these assets into `dist/` for the current root-relative asset references.
- There is no automated test runner configured in `package.json` today. `npm run lint` is the TypeScript check.

## GitHub upload

This workspace has been initialized as a local Git repository. The `.gitignore` excludes local `.env` files, build artifacts, office/PDF references, and tooling folders. Review the staged file list before committing and never stage `.env`.

```powershell
# Run this only if starting from a folder that is not already a Git repository:
git init
git add .
git status --short
git diff --cached --stat
git commit -m "Prepare Aushadh Suraksha for deployment"
git branch -M main
git remote add origin https://github.com/<your-account>/<your-repository>.git
git push -u origin main
```

Create an empty repository in GitHub first and replace the URL placeholder. If Git is already initialized later, skip `git init`; if `origin` already exists, use `git remote set-url origin <repository-url>`.

## Presentation notes

See [docs/PROJECT_PRESENTATION_GUIDE.md](docs/PROJECT_PRESENTATION_GUIDE.md) for a short project explanation, architecture walkthrough, demo script, and accurate statements about implemented scope.
