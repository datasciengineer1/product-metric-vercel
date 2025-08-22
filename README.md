# Metric Trees MVP — Vercel-only (Free, Flat Root)

This is a **clean, self-contained** Next.js project (app router) that runs both the UI and API on **Vercel Free**.
It includes API routes for:
- `POST /api/metric-tree/expand`
- `POST /api/metric-tree/ideate`
- `POST /api/explain`
- `POST /api/elasticities/estimate`
- `POST /api/rag/search`

## Local dev

```bash
npm i
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Create a new GitHub repo and push this folder's contents (or drag-and-drop the zip in Vercel's "Import Project").
2. Vercel → New Project → import repo.
3. Framework detected: Next.js. No env vars required.
4. Deploy. That's it.

## Notes

- RAG uses a lightweight TF-IDF over files in `data/rag/` (no external DB). Add more `.md` files there.
- What-if elasticities are a simple propagation model for quick estimates.
- Replace the demo UI in `app/page.tsx` with your React Flow canvas when ready.