# Shafol development guide

## Landing page on Windows

Extract the whole ZIP, including the .preview folder. Double-click **Start Shafol.cmd** in this folder and open http://127.0.0.1:4173/. Keep the command window open while browsing. The gallery uses local images, so visiting the landing page does not contact portfolio sites. Opening a gallery link or a domain portal visits that site.

**Refresh previews.cmd** opens the separate owner panel in Edge. Choose Refresh next to one site or Refresh all to visit the approved public homepages and replace the local gallery images. Reload the landing page after the panel finishes. The panel keeps the previous image after a failed capture. Inspect each new preview before publication, especially sites with rotating banners. The laptop and phone use separate, curated screenshots. Refreshing a homepage leaves those two views intact.

The page starts with English Language Society of MBSTU. Drag horizontally or focus a website and use the left and right arrow keys. The laptop and phone follow your choice. Select a card or the device preview to open the website in a new tab. Hover or focus pauses the gallery. Press Space on a card to toggle a lasting pause. The logo row has its own pause button. With reduced motion enabled, both rows wait for input.

The gallery also has a project selector and a pause button. The selected card moves into the laptop as you scroll. The Find button highlights one action on both screen sizes. When replacing a pair of device images, check the corresponding entry in `highlights` in `flagship/gallery.mjs`. Each rectangle records its centre x, centre y, width and height as percentages of the screenshot. Omit the highlight if the action is no longer visible on both screens.

The package selector shows two equal payments based on the shared fees. The blue vase is an example order. Its quantity changes the test message, while the calculators start with the cost of one vase. Using a calculated price only updates price and product cost. The remaining order costs stay editable. The sales check, calculator values and invoice draft stay in this page until it is closed or reloaded. A meeting request needs manual confirmation.

For an approved addition, add one entry in `flagship/gallery.mjs` and provide its real 960 by 600 homepage under `flagship/media/gallery/<id>.webp`. A story uses the matching wide and portrait views at `flagship/media/<id>-detail.webp` and `flagship/media/<id>-detail-phone.webp`. Capture both views at the top of the homepage with the navigation visible. A site without a story can start with its homepage alone. Check the launch list in the tests before increasing the public count. Rebuild after changing the list.

The Windows x64 bundle includes the local browser and image-processing libraries. Microsoft Edge and Node are required. From the extracted root after building, run `node flagship/tests/landing.mjs` to exercise the business tools and a local capture fixture. Run `node flagship/tests/motion.mjs` for both interactive rows, device changes, failed images, touch gestures and the 27-entry sample. These checks stay local.

The book and BemanTech slots are for local review. BemanTech uses the embedded original from the local brand presentation and links to the partnerships page. Haate Gora links to its local profile. The strip also includes the nine projects, with a text wordmark for Wovriko and header marks from the four saved screenshots. Confirm approved wording, assets, rights and destinations or omit those slots before a public release. The tools do not store a saved account history. Print or save invoices before leaving the page.

Run commands from the website checkout. Use Node 22.23.5 or a compatible release with built-in SQLite. The local server uses Node's experimental SQLite module. There are no package installation steps for the flagship. Existing React and Vite dependencies belong to the previous site.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Build and run the preview on IPv4 loopback, port 4173 by default. Rebuild after editing. |
| `npm run build` | Write real page files and listed assets to the ignored dist folder. |
| `npm test` | Build and test routes, portfolio links, validation, error states and persistence. |
| `npm run test:browser` | Build and run the Edge check. Set CHROMIUM to a compatible executable if necessary. Screenshots default to .preview. |
| `npm run preview` | Serve an existing build. |
| `npm run editor` | Start the separate local draft editor in an interactive terminal. |

## Local requests dashboard

Run `npm.cmd run dev` in an interactive terminal. Open `/sign-in` on the same loopback address as the preview. Compare the browser label with the terminal prompt and type `allow` only for your own sign-in. A single 30-minute session is tied to the browser. Use the same host throughout. Local trust depends on control of the terminal. This does not verify remote identity.

Both forms post to `/api/meeting`. Use synthetic data only. The dashboard records follow-up times and status without sending anything. Email and WhatsApp alerts are simulations. Test failures appear beside the saved entry. Closed requests remain until the owner explicitly decides otherwise. The local WhatsApp rehearsal is available only with permission and a phone number. It has no send action. No dashboard code or database is included in the public build.

## Local draft editor

Open http://127.0.0.1:4174/ after starting the editor. Select **Sign in** and compare the two words on screen with the terminal prompt. Type **allow** in that terminal only when you initiated the matching request. Any other answer denies it. Approval expires after one minute. Access assumes a trusted local OS user and a private terminal. Never expose this service to a network or use it for hosted access.

Use **Page copy** or **Featured work**, then **Review** to compare against the public version. **Save draft** appends a local revision. Save before refreshing, signing out or the 30-minute session limit. A second approved sign-in replaces the earlier session. Stop the process with Ctrl+C. Drafts persist in the ignored `.local-data/drafts.sqlite`. The optional private records live in `.local-data/directory.json` on this computer only. Keep both files out of Git and hosting.

The preview is a static rendering with links and scripts disabled. The editor cannot publish or read the enquiries database. Public releases still need a separate reviewed source change. The editor and its data stay out of the static build.

The browser check uses a dedicated temporary profile, loopback server and in-memory database. It exercises the local form with fictional details. It does not follow public portfolio links. The normal preview stores sample requests in the ignored .local-data/requests-local.sqlite file. Use synthetic inputs only. No calendar entry or notification is created.

## Structure

- pages.mjs and components.mjs define the page content and shared header, navigation, portfolio sections and footer. contact.mjs contains the project planner and enquiry form.
- build.mjs emits a flat HTML file for each page plus a custom 404, sitemap and robots file. The local server and vercel.json resolve extensionless routes. The /enquiry page opens directly. /book redirects to /enquiry. /free-demo opens Contact without making an offer. This avoids depending on client routing for direct visits.
- site.css, sections.css and revision.css handle layout and motion preferences. The generated shop illustration represents a fictional business. site.js enhances the native menu, carries selected goals into the editable message and displays field errors. The native form also submits without scripts.
- portfolio.mjs distinguishes fictional demos by use. Community, free and venture projects have separate sections. Do not add unapproved identities or claims.

Check public demo destinations before release. If a destination breaks, clear its URL in portfolio.mjs to hide that example. Keep the slug, screenshot and collection entry. Restore the URL only after verifying the correct fictional demo and attribution. The gallery counts rendered examples and keeps filters in the current browser history entry.

## Hosted boundaries

The static Contact and Enquiry pages offer WhatsApp while hosted storage and rate limiting remain unverified. The preview server renders the local form only with both a writer and a limiter. Restart the preview after editing contact.mjs. Keep the local preview notice and test confirmations separate from any future hosted form.

The optional planner at `/tools` uses goal numbers 0 to 5 in display order. Pricing links use those numbers. Only selected numbers pass to Contact, where the visitor can edit the draft. If the form is unavailable, the draft stays on screen for manual copying. WhatsApp receives only the standard greeting.

Local submissions use server.mjs. Hosted POST requests use api/meeting.mjs and intake.mjs. The hosted adapter requires the production environment, an approved SHAFOL_CONFIRMED_PROJECT, a matching SHAFOL_SUPABASE_URL and the server-only SHAFOL_INSERT_KEY. No default project, client credential or public read endpoint is provided. Leave these settings unset until the project and permissions have been verified by the owner.

The proposed meeting-schema.sql has not been run. Review the actual database role, existing schema, insert and conflict handling, retention policy, recipient workflow and shared rate limits before considering production use. Local servers sharing one SQLite file share its limits. Hosted intake has no configured shared limiter and returns 503 without saving. The sample SQL does not restrict the privileges of an administrator credential. Use an appropriately scoped credential. A duplicate payload within a UTC day uses the same database key. The API returns a generic error when storage fails.

Production hosting, database changes and external submissions each require separate approval. Local testing cannot verify the hosted route mapping, account settings, write permissions or delivery to an inbox.
