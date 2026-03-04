# Notes

Modern full‑stack notes application with a React + Vite frontend and an Express + MongoDB backend. It lets you create, view, edit, and delete notes, with basic rate limiting powered by Upstash Redis.

## Features

- **Create, read, update, delete notes**: Simple CRUD interface for text notes.
- **Responsive UI**: Built with Tailwind CSS and DaisyUI, works well on desktop and mobile.
- **Per‑request rate limiting**: Uses Upstash Redis and `@upstash/ratelimit` to protect the API.
- **MongoDB persistence**: Notes are stored in MongoDB using Mongoose models.
- **Production‑ready build**: Vite builds the frontend, and Express serves the static bundle in production.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, DaisyUI, React Router, Axios, React Hot Toast, MUI (for inputs/styles).
- **Backend**: Node.js, Express, Mongoose, CORS, dotenv, nodemon.
- **Rate limiting / cache**: Upstash Redis + `@upstash/ratelimit`.
- **Database**: MongoDB (Atlas or self‑hosted).

## Project Structure

- `frontend/` – React + Vite app (UI, routing, API client).
- `backend/` – Express API server (routes, controllers, database, rate limiting).
- `package.json` (root) – Convenience scripts for building and starting the app.

## Getting Started (Development)

### 1. Prerequisites

- **Node.js** 18+ and **npm**
- A **MongoDB** instance (local or MongoDB Atlas)
- An **Upstash Redis** REST database (for rate limiting)

### 2. Clone and install dependencies

```bash
git clone <your-repo-url>
cd Notes-main

# Install backend deps
cd backend
npm install

# Install frontend deps
cd ../frontend
npm install
```

### 3. Configure environment variables (backend)

Create a `.env` file inside `backend/`:

```bash
cd backend
cp .env.example .env   # if you have a template, otherwise create .env manually
```

Required variables (names are used in the code):

- `MONGO_URI` – MongoDB connection string.
- `PORT` – Port for the backend server (defaults to `5001` if not set).
- Upstash Redis (via `Redis.fromEnv()`):
  - `UPSTASH_REDIS_REST_URL`
  - `UPSTASH_REDIS_REST_TOKEN`
- `NODE_ENV` – `development` or `production` (controls CORS and static serving).

### 4. Run the app in development

- **Backend** (Express API):

```bash
cd backend
npm start
```

By default the API runs on `http://localhost:5001/api`.

- **Frontend** (Vite dev server):

```bash
cd frontend
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## API Overview

Base URL:

- Development: `http://localhost:5001/api/notes`
- Production: `/api/notes`

Endpoints:

- `GET /api/notes` – Get all notes.
- `GET /api/notes/:id` – Get a single note by ID.
- `POST /api/notes` – Create a new note.
- `PUT /api/notes/:id` – Update an existing note.
- `DELETE /api/notes/:id` – Delete a note.

All write operations expect a JSON body:

```json
{
  "title": "My note",
  "content": "This is the content"
}
```

Requests are rate limited via Upstash; when the limit is exceeded, the API responds with HTTP `429` and a message like `"too many request please try again later"`.

## Production Build

To build the frontend and prepare for serving via Express:

```bash
cd Notes-main
npm run build
```

This installs dependencies and runs `vite build` in `frontend/`, producing a `frontend/dist` folder. In **production** (`NODE_ENV=production`), the Express server:

- Serves static files from `frontend/dist`.
- Falls back to `index.html` for all other routes, enabling client‑side routing.

Start the server (after setting env vars):

```bash
cd backend
NODE_ENV=production npm start
```

## Notes

- The rate limiting key is currently a static value (`my-limit-key`); in a multi‑user system you would typically use a user ID or IP address instead.
- Feel free to customize styles, components, and rate‑limit settings (`slidingWindow(100, "60 s")`) to match your needs.

