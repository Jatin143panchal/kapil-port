# Kapil Port

Production portfolio site — TanStack Start, React 19, Tailwind CSS, deployed on **Cloudflare Workers**.

**Repository:** https://github.com/Jatin143panchal/kapil-port

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:8080 (Vite uses the next free port if 8080 is busy).

## Production deploy (recommended — GitHub Actions)

### 1. GitHub secrets

In **kapil-port → Settings → Secrets and variables → Actions**, add:

| Secret | Where to get it |
|--------|-----------------|
| `CLOUDFLARE_API_TOKEN` | [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens) — template **Edit Cloudflare Workers** |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → Workers & Pages → right sidebar **Account ID** |

### 2. Push to `main`

Every push to `main` runs:

1. **CI** — lint + production build
2. **Deploy** — `wrangler deploy` using the built worker at `dist/server/wrangler.json`

Live URL after deploy: `https://kapil-port.<your-subdomain>.workers.dev`

### 3. Custom domain (optional)

Cloudflare dashboard → **Workers & Pages** → **kapil-port** → **Settings** → **Domains & Routes** → add your domain.

---

## Cloudflare dashboard (Git-connected build)

If you connect the repo in Cloudflare instead of GitHub Actions:

| Setting | Value |
|---------|--------|
| **Production branch** | `main` |
| **Build command** | `npm ci && npm run build` |
| **Deploy command** | `npx wrangler deploy --config dist/server/wrangler.json` |
| **Root directory** | `/` |
| **Node.js version** | `22` |

Do **not** set a static output folder like `dist/client` — this app is SSR on Workers.

`wrangler.json` at the repo root is valid strict JSON (required by Cloudflare’s build parser).

---

## Local deploy

```powershell
$env:CLOUDFLARE_API_TOKEN = "your-token"
$env:CLOUDFLARE_ACCOUNT_ID = "your-account-id"
npm run deploy
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run deploy` | Build + deploy to Cloudflare |
| `npm run lint` | ESLint |
