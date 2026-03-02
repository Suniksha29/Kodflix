# KodFlix

A production-ready Netflix-style streaming UI with secure authentication and TMDB API integration.

## Stack

- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MySQL (Aiven compatible)
- **Auth:** JWT in HTTP-only cookies, bcrypt for passwords
- **Deployment:** Vercel (separate frontend and backend)

## Project structure

```
Kodflix/
├── backend/          # Express API, auth, TMDB proxy
├── frontend/         # Vite + React app
├── README.md
└── .gitignore
```

## Environment setup

### Backend

1. Copy `backend/.env.example` to `backend/.env`.
2. Set:
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (MySQL, e.g. Aiven)
   - `JWT_SECRET` (long random string)
   - `TMDB_KEY` (from [TMDB API](https://www.themoviedb.org/settings/api))
3. Create the `users` table (run `backend/schema.sql` on your MySQL instance, or use `node backend/scripts/init-db.js` after DB is configured).

### Frontend

1. Copy `frontend/.env.example` to `frontend/.env`.
2. For local dev with Vite proxy: leave `VITE_API_URL` empty.
3. For production or direct backend URL: set `VITE_API_URL` to your backend base URL (e.g. `https://your-backend.vercel.app`).

## Run locally

**Backend**

```bash
cd backend
npm install
npm run dev
```

Runs at `http://localhost:5000` (or `PORT` from env).

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://localhost:3000`. API and auth requests are proxied to the backend when `VITE_API_URL` is not set.

## Security

- No secrets in the frontend; TMDB key stays on the backend.
- JWT is stored in an HTTP-only cookie; use `Secure` in production.
- CORS is configured for the frontend origin; set `FRONTEND_URL` on the backend in production.
- `.env` and `.env.*.local` are gitignored; use Vercel (or your host) env vars for production.

## Deployment (Vercel)

### Backend

1. Create a new Vercel project, set **Root Directory** to `backend`.
2. Add environment variables: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `TMDB_KEY`, and optionally `FRONTEND_URL`.
3. Deploy; note the backend URL (e.g. `https://kodflix-api.vercel.app`).

### Frontend

1. Create a new Vercel project, set **Root Directory** to `frontend`.
2. Set **Build Command** to `npm run build`, **Output Directory** to `dist`.
3. Add `VITE_API_URL` with your backend URL (e.g. `https://kodflix-api.vercel.app`).
4. Deploy.

### Monorepo

If both live in one repo, use two Vercel projects: one with root `backend`, one with root `frontend`, each with its own env vars.

## Routes

- `/` or `/signup` – Sign up (redirects to login after success)
- `/login` – Log in (redirects to dashboard on success)
- `/dashboard` – Protected; hero + movie rows (Trending, Popular, Top Rated, Upcoming, Action, Comedy, TV Shows)

## API (backend)

- `POST /auth/signup` – Register (body: full_name, username, email, phone?, password)
- `POST /auth/login` – Login (body: username, password); sets HTTP-only cookie
- `POST /auth/logout` – Clear cookie
- `GET /api/me` – Current user (requires auth cookie)
- `GET /api/movies/all` – Featured + all categories (requires auth cookie)
- `GET /health` – Health check
