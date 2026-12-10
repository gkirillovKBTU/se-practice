# Smart Campus Room Availability Checker

Use Node.js 24, npm and Python 3. From this directory run `npm ci` to install
the locked test dependencies, then run `npm test` to run the Vitest suite.

Run `npm run dev` and open http://localhost:8000/ in a browser. The checker uses
fictional room data and a local mock adapter. It requires no API keys.

For C3, set Start to 11:30 and End to 13:31, leave the room unblocked, then click
**Check availability** and **Explain availability**.
