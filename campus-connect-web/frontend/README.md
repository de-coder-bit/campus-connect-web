# Campus Connect — Frontend (React + Vite + Tailwind)

## Run locally

```bash
cd frontend
npm install
cp .env.example .env   # set VITE_API_BASE_URL if backend isn't on localhost:8080
npm run dev
```

Opens on `http://localhost:5173`. Make sure the backend is running on
`http://localhost:8080` (or update `.env`).

## Free deployment (Vercel)

1. Push this folder to GitHub.
2. [vercel.com](https://vercel.com) → New Project → import the repo → set
   root directory to `frontend`.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist`.
4. Add environment variable `VITE_API_BASE_URL` = your deployed backend URL
   (e.g. `https://campus-connect-api.onrender.com/api`).
5. Deploy — Vercel gives a free `*.vercel.app` domain with auto-deploy on push.

(Netlify works the same way if you prefer it.)
