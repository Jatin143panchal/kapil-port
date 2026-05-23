# Royal Blue Design Studio

Marketing site for Royal Blue Design Studio — built with TanStack Start, React 19, Tailwind CSS, and deployed to Cloudflare Workers.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) (Vite picks the next free port if 8080 is busy).

## Build

```bash
npm run build
```

## Deploy to Cloudflare

### Option A — Local deploy

1. Create a [Cloudflare API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with **Workers Scripts: Edit** permission.
2. Set env vars (PowerShell example):

   ```powershell
   $env:CLOUDFLARE_API_TOKEN = "your-token"
   $env:CLOUDFLARE_ACCOUNT_ID = "your-account-id"
   ```

3. Run: `npm run deploy`

The worker name is `royal-blue-design-studio` (see `wrangler.jsonc`).

### Option B — GitHub Actions (recommended)

After pushing to GitHub, add these repository secrets under **Settings → Secrets and variables → Actions**:

| Secret | Description |
|--------|-------------|
| `CLOUDFLARE_API_TOKEN` | API token with Workers deploy permission |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID |

Every push to `main` runs `.github/workflows/deploy.yml` and deploys automatically.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run deploy` | Build and deploy to Cloudflare Workers |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
