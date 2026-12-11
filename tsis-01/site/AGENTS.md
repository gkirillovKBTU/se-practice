# Site contributor guide

## Scope

The site is a static, three-language mock portfolio with a scroll-driven voyage. Keep its fictional profile, five stops, and harbor accessible without accounts. The contact form opens a Gmail draft for a configured demo inbox.

## Commands

Run these from `tsis-01/site/`:

- `npm run dev` serves the static entry at `http://localhost:5173`.
- `npm test` builds the release and checks voyage logic, locale data, contact URLs, and build output.
- `npm run build` generates the static release in `dist/`. Upload the contents of that directory for deployment.

## Conventions

Follow the root contributor guide. Use two-space indentation, camelCase JavaScript names, and stable kebab-case stop IDs. Update all three dictionaries in `src/locales.js` together. Keep route state in `src/voyage.js`, UI behavior in `src/portfolio.js`, and drawing in the rendering modules. Keep private identifiers and credentials out of source and output.

## Acceptance criteria

- Break a chain with a pointer, touch, or keyboard and open the matching section once.
- Dock after reviewing all required stops. Verify the loss outcome and return link after skipping a required stop. Skipping education alone still permits docking.
- Switch among Kazakh, Russian, and English mid-voyage. Confirm that text, metadata, and document language update and opened stops stay open.
- Review the layout at desktop and phone widths. Verify that content and controls remain usable with reduced motion or unavailable Canvas.
- Verify that valid contact fields open a Gmail draft for the demo inbox and that an unset inbox displays a localized message.
- Keep the deployable output below 25 MB. Run the automated suite and record browser and public-site results separately.
