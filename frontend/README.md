# AI Backend Time Machine: Frontend

React + Vite + Tailwind CSS v4 dashboard for the AI Backend Time Machine backend.

## Run it

```bash
cd frontend
npm install
cp .env.example .env     # optional, defaults to http://localhost:3000
npm run dev              # http://localhost:5173
```

Start the backend first (`node server.js` in `bakend/`). Production build: `npm run build`.

## Environment variables (.env)

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend URL (default `http://localhost:3000`) |
| `VITE_EXTENSION_DOWNLOAD_URL` | VSIX or GitHub release link. Download buttons stay disabled until this is set. |
| `VITE_GITHUB_URL`, `VITE_CONTACT_EMAIL` | Footer links (optional) |

## Structure

```
src/
  components/  common (Button, FormField, badges, states) · layout · dashboard · analysis · landing
  context/     AuthContext.jsx   login state, token, auto-logout on expiry
  hooks/       useAsync.js       loading / error / data helper
  pages/       Home, Login, Register, Dashboard, AnalyzeLogs, InvestigationHistory,
               InvestigationDetails, Extension, Settings
  services/    api.js (Axios instance + token interceptor) and one file per backend area
  utils/       config, format helpers, error messages, token storage
```
