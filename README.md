# Express Middleware Demo

A small Express.js app demonstrating middleware usage (body parsing, logging, and a simple form handler).

## What it does
- Serves a band-name form from `public/index.html`.
- Parses form submissions with `body-parser`.
- Logs requests with `morgan`.
- Combines the submitted street and pet values into a playful "band name" response.

## Quick start
1. Install dependencies
   ```bash
   npm install
   ```
2. Pick an example (see "Index scripts" below) and run it
   ```bash
   node index1.js   # or nodemon index1.js
   ```
3. Open your browser at http://localhost:3000 (or the port you set) and try the route shown for that example.

## Endpoints
- `GET /` – serves the HTML form.
- `POST /submit` – expects `street` and `pet` fields; responds with the generated band name.

## Middleware
- `body-parser.urlencoded({ extended: true })` – parses URL-encoded form bodies.
- `morgan("combined")` – HTTP request logging.
- (Optional) Custom middleware example for band-name generation is present but commented in `index4.js`.

## Index scripts (detailed)
- [index1.js](index1.js) – GET `/` serves `public/index.html`; POST `/submit` parses URL-encoded form data via `body-parser` and logs the submitted fields; response is just the console log (no HTML reply yet).
- [index2.js](index2.js) – Minimal server with `morgan("tiny")`; GET `/` returns plain text "Hello"; useful to see basic third-party logging in action.
- [index3.js](index3.js) – Demonstrates a custom middleware `logger` that prints the HTTP method and URL for every request; GET `/` responds with "Hello" after the logger runs.
- [index4.js](index4.js) – Full demo: GET `/` serves the band-name form; `body-parser.urlencoded` reads the POST body; `morgan("combined")` logs requests; POST `/submit` combines `street + pet` and returns an HTML response; includes a commented custom middleware example for band-name generation.

## Project layout
```
├── index1.js        # Basic form + body parsing
├── index2.js        # Logging-only hello route
├── index3.js        # Custom logger middleware
├── index4.js        # Form UI + logging + parsing
├── package.json     # Dependencies (express, body-parser, morgan)
└── public/
   └── index.html   # Form page for band-name generator
```

## Notes
- Default port is `3000`; change the `port` constant in `index4.js` if needed.
- Make sure the `public` folder stays alongside `index4.js` so static paths resolve correctly.
