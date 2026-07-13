# OctoFit Frontend

This React 19 presentation tier uses `react-router-dom` and fetches backend API data from:

- `/api/users/`
- `/api/teams/`
- `/api/activities/`
- `/api/leaderboard/`
- `/api/workouts/`

## Required environment variable

Define `VITE_CODESPACE_NAME` for Codespaces API routing.

Create `.env.local` in this folder:

```env
VITE_CODESPACE_NAME=your-codespace-name
```

When `VITE_CODESPACE_NAME` is set, the app calls endpoints like:

`https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`

If it is not set, the app safely falls back to localhost:

`http://localhost:8000/api/users/`

## Run

```bash
npm install --prefix octofit-tracker/frontend
npm run dev --prefix octofit-tracker/frontend
```
