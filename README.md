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

1. Log in: `npx wrangler login`
2. Deploy: `npm run deploy`

The worker name is `royal-blue-design-studio` (see `wrangler.jsonc`).

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run deploy` | Build and deploy to Cloudflare Workers |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
