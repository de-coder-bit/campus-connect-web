# Campus Connect — Web Edition

A full-stack rebuild of Campus Connect as a web app: React (Vite + Tailwind)
frontend, Java Spring Boot backend, JWT auth, a built-in AI assistant
(Gemini), and a blue/white theme across every page.

```
campus-connect-web/
├── frontend/   React + Vite + Tailwind SPA
└── backend/    Spring Boot REST API (JWT auth, JPA, H2/Postgres, Gemini AI)
```

## Tech stack

- **Frontend:** React 18, React Router, Tailwind CSS, Axios, Vite
- **Backend:** Java 17, Spring Boot 3 (Web, Security, Data JPA, WebSocket)
- **Auth:** JWT (stateless, BCrypt password hashing)
- **Database:** H2 (in-memory, zero setup) → swap to PostgreSQL for production
- **AI:** Google Gemini API (server-side, key never touches the browser)
- **Hosting (all free tier):** Vercel (frontend), Render (backend), Neon (Postgres)

## Features

- Auth — sign up / sign in with JWT
- Dashboard — points, streak, groups, upcoming event at a glance
- Discover — swipe-style peer matching (connect / skip)
- Groups — browse, create, join, and a detail page listing members
- Events — browse, create, RSVP, and a detail page listing attendees
- Messages — threaded chat
- AI Assistant — floating chat bubble + dedicated page, answers app questions
  and study questions (Gemini-powered)
- Leaderboard + badges (gamification)
- Notifications
- Profile — view and edit name, major, bio

## Quick start (local)

```bash
# Terminal 1 — backend
cd backend
mvn spring-boot:run

# Terminal 2 — frontend
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`, sign up an account, and you're in. See
`backend/README.md` for enabling the AI assistant (needs a free Gemini
API key) and full endpoint docs.

---

## Deploying for free (Vercel + Render + Neon)

Do these in order — database first, then backend, then frontend.

### 1. Database — Neon (free Postgres)

1. Go to [neon.tech](https://neon.tech), sign up, create a project.
2. Copy the connection string it gives you (looks like
   `postgresql://user:password@host/dbname?sslmode=require`).
3. From that, note the **host**, **database name**, **user**, and **password**
   separately — you'll need them as env vars below.

### 2. Push your code to GitHub

If you haven't already:
```bash
cd campus-connect-web
git init
git add .
git commit -m "Campus Connect web app"
git remote add origin https://github.com/<your-username>/campus-connect-web.git
git push -u origin main
```

### 3. Backend — Render (free web service)

1. Go to [render.com](https://render.com), sign up, **New → Web Service**.
2. Connect your GitHub repo, set **Root Directory** to `backend`.
3. **Build Command:** `mvn clean package -DskipTests`
4. **Start Command:** `java -jar target/campus-connect-backend-1.0.0.jar`
5. Add environment variables:
   ```
   DB_URL=jdbc:postgresql://<neon-host>/<db>?sslmode=require
   DB_USER=<neon-user>
   DB_PASSWORD=<neon-password>
   DB_DRIVER=org.postgresql.Driver
   JWT_SECRET=<a long random string — generate one, don't reuse the default>
   CORS_ORIGINS=https://<your-frontend-domain-from-step-4>
   GEMINI_API_KEY=<your Gemini key, optional>
   ```
6. Deploy. Render gives you a URL like `https://campus-connect-api.onrender.com`.
   (Free tier sleeps after inactivity — first request after idle takes a few
   seconds to wake up. Fine for a demo.)

### 4. Frontend — Vercel

1. Go to [vercel.com](https://vercel.com), sign up, **New Project** → import
   the same repo, set **Root Directory** to `frontend`.
2. Framework preset: **Vite**. Build command `npm run build`, output dir `dist`.
3. Add environment variable:
   ```
   VITE_API_BASE_URL=https://campus-connect-api.onrender.com/api
   ```
   (use your actual Render URL from step 3)
4. Deploy. Vercel gives you a free `*.vercel.app` domain.

### 5. Close the loop

Go back to Render and update `CORS_ORIGINS` to your actual Vercel URL
(e.g. `https://campus-connect-web.vercel.app`), then redeploy the backend
so it accepts requests from your live frontend.

You now have a live, shareable link — put it on your resume and GitHub repo.

---

## Talking points for interviews

- **Full-stack ownership:** REST API design, JWT-based stateless auth,
  JPA entity relationships (many-to-many for group members / event RSVPs).
- **Security:** passwords hashed with BCrypt, JWT validated per-request via
  a custom filter, CORS locked to the deployed frontend origin, API keys
  kept server-side only (never shipped to the browser).
- **AI integration:** a chat feature backed by Gemini, called from the
  backend so the API key stays secret — a common real-world pattern.
- **Free-tier deployment:** entire stack runs at $0/month (Vercel + Render +
  Neon), a good story for why you chose that architecture.
