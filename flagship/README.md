# Shafol development guide

Run commands from the website checkout. Use Node 22.23.5 or a compatible release with built-in SQLite. The local server uses Node's experimental SQLite module. There are no package installation steps for the flagship. Existing React and Vite dependencies belong to the previous site.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Build and run the preview on IPv4 loopback, port 4173 by default. Rebuild after editing. |
| `npm run build` | Write real page files and listed assets to the ignored dist folder. |
| `npm test` | Build and test routes, portfolio links, validation, error states and persistence. |
| `npm run test:browser` | Build and run the Edge check. Set CHROMIUM to a compatible executable if necessary. Screenshots default to .preview. |
| `npm run preview` | Serve an existing build. |

The browser check uses a dedicated temporary profile, loopback server and in-memory database. It exercises the local form with fictional details. It does not follow public portfolio links. The normal preview stores sample requests in the ignored .local-data/preview.sqlite file. Use synthetic inputs only. No calendar entry or notification is created.

## Structure

- pages.mjs and components.mjs define the page content and shared header, navigation, portfolio sections and footer. contact.mjs contains the project planner and enquiry form.
- build.mjs emits a flat HTML file for each page plus a custom 404, sitemap and robots file. The local server and vercel.json resolve extensionless routes. Existing enquiry aliases lead to /contact. This avoids depending on client routing for direct visits.
- site.css handles layout and motion preferences. shore.svg is a static place for future artwork. site.js enhances the native menu, carries selected goals into the editable message and displays field errors. The native form also submits without scripts.
- portfolio.mjs distinguishes fictional demos by use. Community, free and venture projects have separate sections. Do not add unapproved identities or claims.

Check public demo destinations before release. If a destination breaks, clear its URL in portfolio.mjs to hide that example. Keep the slug, screenshot and collection entry. Restore the URL only after verifying the correct fictional demo and attribution. The gallery counts rendered examples and keeps filters in the current browser history entry.

## Hosted boundaries

The static Contact page offers WhatsApp while hosted storage and rate limiting remain unverified. The preview server renders the local form only with both a writer and a limiter. Restart the preview after editing contact.mjs. Keep the local preview notice and test confirmations separate from any future hosted form.

The optional planner at `/tools` uses goal numbers 0 to 5 in display order. Pricing links use those numbers. Only selected numbers pass to Contact, where the visitor can edit the draft. If the form is unavailable, the draft stays on screen for manual copying. WhatsApp receives only the standard greeting.

Local submissions use server.mjs. Hosted POST requests use api/meeting.mjs and intake.mjs. The hosted adapter requires the production environment, an approved SHAFOL_CONFIRMED_PROJECT, a matching SHAFOL_SUPABASE_URL and the server-only SHAFOL_INSERT_KEY. No default project, client credential or public read endpoint is provided. Leave these settings unset until the project and permissions have been verified by the owner.

The proposed meeting-schema.sql has not been run. Review the actual database role, existing schema, insert and conflict handling, retention policy, recipient workflow and shared rate limits before considering production use. The local rate limiter is per process. The sample SQL does not restrict the privileges of an administrator credential. Use an appropriately scoped credential. A duplicate payload within a UTC day uses the same database key. The API returns a generic error when storage fails.

Production hosting, database changes and external submissions each require separate approval. Local testing cannot verify the hosted route mapping, account settings, write permissions or delivery to an inbox.
