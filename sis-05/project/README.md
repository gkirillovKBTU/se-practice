# Smart Campus

A local availability demo for Study Room A. The demo clock is 09:00 and the
existing reservation runs from 10:00 to 11:00. The explanation uses a local mock.

Use Node.js 24, npm and Python 3. From this directory run:

```sh
npm ci
npm test
npm run lint
npm run build
npm run dev
```

Open http://localhost:8000. Check the default 11:00–12:00 slot, request an
explanation, then select **Simulate API failure** and request it again to see
the fallback. The build command validates JavaScript syntax. The browser
loads the source modules directly.
