# Simple App Builder

This project is a small full-stack application that lets a user submit a prompt from the frontend and send it to a backend API.

## Project Structure

- `backend/` — FastAPI server
- `frontend/` — Next.js client application

## Requirements

- Python 3.12+
- Node.js 18+
- npm

## Running the Backend

1. Go to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   uv sync
   ```
3. Start the server:
   ```bash
   uv run uvicorn main:app --reload
   ```

The backend will run at:
- http://localhost:8000

## Running the Frontend

1. Go to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run at:
- http://localhost:3000

## API Overview

- `GET /` — health check
- `POST /generate` — accepts a JSON body like:
  ```json
  {
    "prompt": "Your prompt here"
  }
  ```

## Notes

- The frontend sends requests to `http://localhost:8000/generate`.
- If you change the backend URL later, update the request logic in [frontend/src/app/page.tsx](frontend/src/app/page.tsx).
