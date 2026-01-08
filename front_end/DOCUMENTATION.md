# Word Search Front End - Quick Start Guide

This document explains the project in plain language and how to run it.

## Technologies used
- Next.js 16.1.1 + React 19.2.3
- TypeScript 5
- Tailwind CSS 4 + class-variance-authority + clsx/classnames
- Axios (HTTP client)
- Cypress + Cucumber preprocessor (E2E)

## What this app does
- You paste a grid of letters (the matrix).
- You type a list of words.
- The app searches the grid and highlights where each word appears.

## What you need installed
- Node.js (latest LTS is fine)
- npm (comes with Node.js)

## How to run the app
1) Install dependencies:
```
npm install
```
2) Start the app:
```
npm run dev
```
3) Open in your browser:
```
http://localhost:3000
```

## How to use the app
1) In "Words", type the words, one per line.
2) In "Matrix", paste one row per line. All rows must have the same length.
3) Click "Search".


If something is wrong:
- Depending on how you enter words and rows, the app can show different errors
- The Search button stays disabled until inputs are valid.

## API connection (important)
This front end calls a backend endpoint:
```
POST /wordsearch
```
The base URL comes from `.env`:
```
NEXT_PUBLIC_API_BASE_URL="http://localhost:5070"
```
Make sure your backend is running at that URL, or update `.env`.

## Example request and response
Request:
```json
{
  "matrix": ["abcde", "fghij", "klmno"],
  "words": ["abc", "gh", "klm"]
}
```

Response:
```json
{
  "data": {
    "top": [
      {
        "word": "abc",
        "count": 1,
        "matches": [{ "row": 0, "col": 0, "dir": "H", "length": 3 }]
      }
    ],
    "meta": { "rows": 3, "cols": 5, "distinctWords": 3 }
  }
}
```

## Testing (E2E)
This project includes Cypress tests.

Run E2E in a browser:
```
npm run test-dev
```

The main feature file is:
`cypress/integration/end-to-end/search-word.feature`

## Where the main code lives
- UI view: `src/components/organism/word-search/`
- Logic (state + validation): `src/hooks/use-word-search.ts`
- Helpers (parsing/validation): `src/utils/word-search.ts`
- API call: `src/actions/search.ts`

## Common problems
- Search button disabled:
  - You must add at least one word.
  - Matrix rows must all be the same length.
- Import error in Cypress (`@badeball/.../esbuild`):
  - Fix `moduleResolution` in `tsconfig.json` to `NodeNext` if needed.
