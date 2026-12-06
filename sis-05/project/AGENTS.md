# Smart Campus

## Purpose

Check availability for a fictional study room and explain the result locally.

## Architecture

- `index.html` and `style.css` define the browser UI.
- `src/App.js` handles form events and renders results as text.
- `src/booking.js` owns deterministic availability decisions.
- `src/explain.js` validates explanation requests and mediates the mock adapter.

## Setup

Use Node.js 24 and Python 3. Run `npm ci` in this directory to install the locked test runner.

## Safe commands

- Test with `npm test`.
- Lint with `npm run lint` for syntax checks.
- Build with `npm run build` for a static-source preflight.
- Run locally with `npm run dev`.

## Coding conventions

Use ES modules. Keep availability rules in the booking module and render explanations
through `textContent`. Use fictional room data.

## Test expectations

Run the entire test suite and static preflight. Check that available, overlap,
and fallback states appear in the browser when local hosting is available.
Record any blocked checks. A human must review the diff and approve before merge.

## Forbidden actions

Never commit secrets or real user data. Never deploy to production. Never run
destructive commands. Never change dependencies without human review.
