# Campus Connect — Backend (Spring Boot)

Java 17 + Spring Boot 3 REST API. Ships with an in-memory H2 database by
default so it runs with **zero setup** — swap to Postgres with three
environment variables when you're ready to deploy.

## Run locally

Requires: Java 17+, Maven (or use the IDE's built-in Maven).

```bash
cd backend
mvn spring-boot:run
```

The API starts on `http://localhost:8080`. A few groups, events, and badges
are auto-seeded on first boot (see `DataSeeder.java`) so the frontend has
data to show immediately. Sign up a user from the frontend (or via
`POST /api/auth/signup`) to start using it.

H2 console (dev only): `http://localhost:8080/h2-console` — JDBC URL
`jdbc:h2:mem:campusconnect`, user `sa`, blank password.

## Key endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account, returns JWT |
| POST | `/api/auth/login` | Sign in, returns JWT |
| GET | `/api/users/me` | Current profile |
| GET | `/api/groups`, `/api/groups/mine` | List / my groups |
| POST | `/api/groups/{id}/join` | Join a group |
| GET | `/api/events` | List events |
| POST | `/api/events/{id}/rsvp` | RSVP |
| GET | `/api/matches/suggested` | Discovery candidates |
| POST | `/api/matches/{id}/connect` \| `/skip` | Swipe actions |
| GET | `/api/chat/threads`, `/api/chat/threads/{id}/messages` | Chat |
| GET | `/api/gamification/leaderboard`, `/badges` | Gamification |
| GET | `/api/notifications` | Notifications |
| POST | `/api/ai/chat` | AI assistant (campus Q&A + study help) |

All endpoints except `/api/auth/**` require `Authorization: Bearer <token>`.

## AI Assistant setup

The floating chat bubble and the "AI Assistant" page call `/api/ai/chat`,
which forwards to Google's Gemini API server-side (your API key never
reaches the browser). To enable it:

1. Get a free API key from [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
   (no credit card required — Gemini's free tier is generous enough for a
   demo/portfolio project)
2. Set the environment variable before starting the backend:
   ```bash
   export GEMINI_API_KEY=AIza...
   mvn spring-boot:run
   ```
   (On Windows/Git Bash: `GEMINI_API_KEY=AIza... mvn spring-boot:run`,
   or set it as a system environment variable.)

Without a key set, the assistant responds with a friendly "not configured
yet" message instead of erroring — the rest of the app works normally.

Model defaults to `gemini-2.0-flash`; override with `GEMINI_MODEL` if you
want to point at a different Gemini model.

## Free deployment (Render + Neon)

1. **Database — Neon (free Postgres):** create a project at
   [neon.tech](https://neon.tech), copy the connection string.
2. **Backend — Render (free web service):**
   - New Web Service → connect this repo → root directory `backend`
   - Build command: `mvn clean package -DskipTests`
   - Start command: `java -jar target/campus-connect-backend-1.0.0.jar`
   - Environment variables:
     ```
     DB_URL=jdbc:postgresql://<neon-host>/<db>?sslmode=require
     DB_USER=<neon-user>
     DB_PASSWORD=<neon-password>
     DB_DRIVER=org.postgresql.Driver
     JWT_SECRET=<generate a long random string>
     CORS_ORIGINS=https://<your-frontend-domain>
     ```
3. Render will give you a public URL like `https://campus-connect-api.onrender.com`
   — put that in the frontend's `VITE_API_BASE_URL`.

Render's free tier sleeps after inactivity and wakes on the next request
(a few seconds of cold start) — fine for a demo/portfolio project.
