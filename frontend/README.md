# Frontend

This folder contains the Next.js frontend for the AI app builder project.

## Overview
The frontend provides a simple UI where a user can enter a prompt and send it to the backend API for processing.

## Requirements
- Node.js 18+ (recommended)
- npm

## Setup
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

The app will be available at:
- `http://localhost:3000`

> Make sure the backend is already running on `http://localhost:8000` before testing the frontend.

## Project Structure
- [src/app/page.tsx](src/app/page.tsx) — main page with the prompt input and API request logic
- [src/app/layout.tsx](src/app/layout.tsx) — root layout and metadata
- [src/app/globals.css](src/app/globals.css) — global styles

## How the App Works
1. The user enters text in the input box.
2. Clicking **Generate** sends a `POST` request to the backend endpoint `/generate`.
3. The backend response is shown in the page as formatted JSON.

## Useful Commands
```bash
npm run dev    # start local development server
npm run build  # create production build
npm run start  # run production build locally
npm run lint   # run ESLint checks
```

## Notes
- The frontend currently uses `axios` to call the backend.
- If you change the backend URL later, update the request URL in [src/app/page.tsx](src/app/page.tsx).

