# Vocalcom Challenge - General Guide

This repository includes a .NET backend API and a Next.js frontend for solving a word search on a character matrix.

## Repository Structure

- `API/` -> .NET backend (solution and API project)
- `front_end/` -> Next.js frontend

## Prerequisites

- .NET SDK 8.0+
- Visual Studio 2022 (recommended for backend)
- Node.js (LTS) + npm

## Backend (API)

Overview:

- REST API to search words inside a matrix.
- Detects occurrences horizontally and vertically.

Default local URLs:

- `https://localhost:7071`
- `http://localhost:5070`

Swagger:

- `http://localhost:7071/swagger/index.html`

Run (Visual Studio):

1. Open `API/API.sln` in Visual Studio 2022.
2. Set the API project as startup.
3. Run.

## Frontend (Next.js)

Overview:

- UI to paste the matrix and the word list.
- Validates inputs and shows matches.

Install and run:

```bash
npm install
npm run dev
```

Open:

- `http://localhost:3000`

Backend connection:

- The frontend calls `POST /wordsearch`.
- Configure `NEXT_PUBLIC_API_BASE_URL` in `front_end/.env`.
- Expected default value:
  - `NEXT_PUBLIC_API_BASE_URL="http://localhost:5070"`

## Recommended Flow

1. Start the backend.
2. Start the frontend.
3. Use the UI to load words and matrix and run the search.

## Testing (frontend)

- E2E with Cypress:

```bash
npm run test-dev
```

## Useful Paths and Files

- Backend docs: `API/API/DOCUMENTATION.md`
- Frontend docs: `front_end/DOCUMENTATION.md`
