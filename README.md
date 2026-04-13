# Backend Deployment and Optimization Guide

This backend is configured with production-oriented build settings, typed environment validation, and platform deployment support.

## What Was Implemented

- Optimized production build with `esbuild` bundling and minification
- Strict, validated environment management using `dotenv` + `zod`
- Render deployment manifest via `render.yaml`
- Deployment-ready scripts in `package.json`

## Scripts

- `npm run dev`: local development with watch mode
- `npm run typecheck`: strict TypeScript checks
- `npm run build`: production bundle to `dist/index.js`
- `npm run start`: run compiled server

## Environment Variables

Use `.env.example` as the source of truth.

- `NODE_ENV`: `development | test | production`
- `PORT`: backend port
- `FRONTEND_ORIGIN`: allowed CORS origin(s), comma-separated or `*`
- `API_PREFIX`: route prefix for API endpoints

## Deploy Backend on Render

1. Push repository to GitHub.
2. In Render, create a new Web Service and point it to this repo.
3. Render auto-detects `render.yaml`. If prompted:
   - Build command: `npm ci ; npm run build`
   - Start command: `npm run start`
4. Set `FRONTEND_ORIGIN` to your frontend Vercel URL.
5. Deploy and verify:
   - `GET /health`
   - `GET /api/status`

## Deploy Frontend on Vercel (Full-Stack Pairing)

If your frontend lives in another folder/repo:

1. Import frontend project in Vercel.
2. Add environment variable such as `VITE_API_URL` pointing to Render backend URL.
3. In frontend production build, enable:
   - route-level code splitting
   - lazy loading for heavy routes/components
   - tree-shaking and dependency trimming
   - asset compression and caching headers
4. Redeploy frontend and test app flows.

## Bundle Size Notes

- Backend uses a minified esbuild bundle in `dist/index.js` to reduce startup footprint.
- Keep runtime dependencies minimal and remove unused packages regularly.
- Prefer modular imports and avoid shipping dev-only utilities in runtime code.
