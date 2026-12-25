# Shafol website architecture

**Shafol helps people start a business, solve problems in a running business and build the digital systems to run it.** The website should let a visitor choose the help they need before asking them to choose a product.

Keep the **16 existing pages** and the 404. Add **two proposed pages** for starting a business and business consulting. The proposed **18-page site** separates business services, brands and community work. Study abroad support and YouTube channels have a future place. Private admin stays separate.

[Page index](#page-index) · [Businesses](#businesses) · [Future sectors](#future-sectors) · [Existing work](#existing-work) · [Build order](#build-order)

## The site at a glance

```text
Shafol home  /
├── Solutions  /services
│   ├── Start a business  /start-a-business  [new]
│   ├── Business consulting  /business-consulting  [new]
│   ├── Digital setup  /services#digital  [section]
│   ├── Project planner  /tools
│   ├── Pricing  /pricing
│   └── FAQ  /faq
├── Businesses  /ventures
│   ├── Sectors and brands  [directory entries]
│   └── Co-founding  /ventures#founders  [section]
├── Work  /work
│   ├── Community work  /work#community  [section]
│   ├── Free projects  /work#open  [section]
│   └── Website demos  /demos
├── Community and CSR  /community
├── About  /about
│   └── B2B partnerships  /partners
├── Contact  /contact
├── Privacy  /privacy
├── Terms  /terms
├── Accessibility  /accessibility
└── Site map  /sitemap
```

The tree shows how pages relate. **Solutions** answers “How can Shafol help my business?” **Businesses** answers “Which brands is Shafol involved with?” **Work** shows examples. **Community** explains Shafol’s social contribution. Keep internal business operations out of public copy.

| What the visitor says | Where to take them | What they should find |
|---|---|---|
| “I have an idea. How do I turn it into a business?” | [Start a business](#start-a-business) | A path from testing the idea to learning how to run the first order |
| “People ask about my products but few buy.” | [Business consulting](#business-consulting) | A way to find where customers stop and decide what to test first |
| “Our orders are scattered across messages.” | [Solutions](#solutions) | Website, profiles, content, WhatsApp and a clear process for handling enquiries |
| “I want a co-founder.” | [Businesses](#businesses) | How a venture discussion differs from buying a service |

**Sector directory** · Jazura for footwear, WOVRIKO for clothing and hoodies, TeaVerse for food and beverages, and Shilpo BD for crafts. Keep their individual statuses visible in the [business map](#businesses). ELS MBSTU belongs to [Community and CSR](#community-and-csr).

## Page index

Select a page to read its sections in order. **Core** pages help an owner take action, **Explore** pages cover a particular interest and **Reference** pages help visitors find answers. Only the two rows marked new need new addresses. Use the existing page layout for both.

| Page | Address | Parent | Main entry | Priority |
|---|---|---|---|---|
| [Home](#home) | `/` | Site root | Logo | Core |
| [Solutions](#solutions) | `/services` | Home | Header | Core |
| [Start a business](#start-a-business) | `/start-a-business` | Solutions | Home and Solutions | Core, new |
| [Business consulting](#business-consulting) | `/business-consulting` | Solutions | Home and Solutions | Core, new |
| [Businesses](#businesses) | `/ventures` | Home | Header | Explore |
| [Work](#work) | `/work` | Home | Header | Explore |
| [Community and CSR](#community-and-csr) | `/community` | Home | Header and Work | Explore |
| [Pricing](#pricing) | `/pricing` | Solutions | Home and Solutions | Core |
| [Contact](#contact) | `/contact` | Home | Header and meeting buttons | Core |
| [Project planner](#project-planner) | `/tools` | Solutions | Solutions, Pricing, Contact | Explore |
| [Website demos](#website-demos) | `/demos` | Work | Work and Solutions | Explore |
| [B2B partnerships](#b2b-partnerships) | `/partners` | About | Home and About | Explore |
| [About](#about) | `/about` | Home | Header | Explore |
| [FAQ](#faq) | `/faq` | Solutions | Home and Pricing | Reference |
| [Privacy](#privacy) | `/privacy` | Home | Form and footer | Reference |
| [Terms](#terms) | `/terms` | Home | Pricing and footer | Reference |
| [Accessibility](#accessibility) | `/accessibility` | Home | Footer | Reference |
| [Site map](#site-map) | `/sitemap` | Home | Footer and 404 | Reference |

## Existing work

Start in the existing `website-flagship` folder on `local/shafol-site`. The working files contain newer changes than the last website commit. Preserve these edits, including files Git has yet to track. The separate `website` folder holds the older version.

The 104 items below describe what a visitor sees or does. Some are states of a single control. Section names describe the content. Keep the current wording and layout wherever they already do the job.

| Decision | Items | Instruction |
|---|---|---|
| Keep | 34 | Use the existing section or behaviour as it stands. |
| Adjust | 44 | Edit only the named content, link, grouping or state in place. |
| Reuse | 9 | Show existing material in another position from the same source. |
| Add | 14 | Provide missing content in the existing design, including the two new page outlines. |
| Hold | 3 | Defer the planned clothing brand, team list and any unverified limitations pending evidence or clearance. |

These counts cover decisions across the 18 proposed public pages. The private editor and hosted form setup are separate work.

| Already present | Where it lives | How to use it |
|---|---|---|
| Public pages, FAQ and 404 | `flagship/pages.mjs` | Edit the existing page entries. Share the two FAQ answers with Home. |
| Header, footer, WhatsApp, buttons and disclosures | `flagship/components.mjs` | Keep one shared set of controls. Reuse the same links for the visitor site map. |
| Six Home sections, Services, Ventures and project views | `flagship/features.mjs` | Retain existing sections and add the owner choices and two FAQ answers. |
| Doorway, sea, pause control and stills | `flagship/scene.js`, `cove.js` and `media/` | Keep the scene, its responsive images and its reduced-motion fallback. |
| Three venture records, three project records and 15 editable fields | `flagship/directory.mjs` | Point the future editor at these records and `pagesFor`. Avoid a second catalogue. |
| 27 demo records in four groups | `flagship/portfolio.mjs` | Keep one catalogue behind the previews, search and filters. |
| Planner, form, topic selection, filters and switchers | `flagship/contact.mjs` and `flagship/site.js` | Retain the working handoff. Extend it with three new topics and a question shortcut. |
| Local request handling and hosted adapter | `flagship/intake.mjs`, `server.mjs`, `rate-limit.mjs` and `api/meeting.mjs` | Keep validation, local tests and duplicate safeguards. Supply the shared hosted limiter separately. |
| Responsive layouts and direct URLs | `flagship/site.css`, `sections.css`, `build.mjs` and `vercel.json` | Keep the current styling and route generation. Extend existing redirects only after checking old links. |

**Local checks** covered all 16 page files and the 404 against the current source. All 12 existing tests passed. Desktop and mobile browser checks confirmed the project switcher, demo search and reset, catalogue selections, editable brief and three specialist enquiry paths. Passing question intent in a link still opens the meeting option. The saved preview stylesheet predates the latest edits, so these checks used the current styles in memory.

## Navigation and shared layout

**Desktop header**

```text
Shafol    Solutions    Businesses    Work    Community    About    Contact    [WhatsApp]
```

The logo returns home. Keep the six-link header. Rename Services to Solutions and Ventures to Businesses while keeping their URLs. Move Pricing into Solutions, Home and the footer. Give Community its own header link. WhatsApp opens a neutral, editable draft such as “Hello Shafol, I’d like to discuss my business.” The visitor chooses whether to send it. Give **Book a meeting** the strongest emphasis in the page itself. Avoid a second floating chat button.

**The mobile header** keeps the existing Shafol mark, WhatsApp and Menu control in one row. Open the six main links in desktop order. Follow with Start a business, Business consulting, Pricing, Project planner, Website demos, B2B partnerships and FAQ. Close with the same control or Escape and restore focus. Put the current page in bold and mark it for screen readers.

**The page body** starts with a skip link destination and one clear title. Place short introductions beneath titles. Use section headings, real link labels and native scrolling. For long lists, put jump links below the introduction. The flat pages need no breadcrumb row. A future guide gets a link back to Guides beneath its title.

**The footer** keeps its Shafol mark, Tangail, Bangladesh, and direct WhatsApp link. Regroup the existing links and stack the groups on phones.

| Group | Links in order |
|---|---|
| Business support | Solutions, Start a business, Business consulting, Pricing, Project planner, FAQ |
| Explore | Businesses, Work, Website demos, Community and CSR |
| Shafol | About, B2B partnerships, Contact |
| Site information | Privacy, Terms, Accessibility, Site map |

End with copyright and **Back to top**. Keep unverified contact details, personal profiles, source repositories and every admin link out of this area.

**Visual rules** apply to all pages. Use a light background, navy text and aqua accents. Put labels below the subjects they describe. Avoid eyebrows, title bars, italics, icon-only arrows, rotating banners and decorative card grids. Use English throughout. The locked Bangla line appears only on Home and Contact.

**Reading and interaction** follow the same order on desktop and mobile. Place text before its illustration on a phone. Keep examples readable without motion or scripts. Use visible keyboard focus, text errors and touch targets around 44 pixels. Reserve image space and describe relevant content in alternative text. Prioritise actual project views over decoration.

## Home

`/` · Start with the owner’s situation. Keep the six working sections. Insert a choice of support after the opening and a short FAQ before the close.

1. **Your Digital Business Solution.** · Adjust

   Keep the headline, Bangla line, meeting button, sea and doorway scene, stills and pause control. Update only the supporting sentence.

   > Your Digital Business Solution.
   >
   > তুমি সফল হলে, সফল হবে বাংলাদেশ
   >
   > We help you start a business, solve problems as you grow and reach customers online.
   >
   > **Book a meeting**

   Link to `/contact`. Use prices only when scope and terms have been approved together.

2. **What do you need help with?** · Add

   Use three simple linked sentences. Put the owner’s words first. The supporting line explains what happens on the next page.

   | Visitor’s choice | Supporting line | Destination |
   |---|---|---|
   | I want to start a business | Test your idea and learn how to take your first order. | `/start-a-business` |
   | My business is stuck | Find where enquiries, orders or deliveries break down. | `/business-consulting` |
   | I need a digital setup | Connect your website, profiles and WhatsApp to the way you work. | `/services#digital` |
3. **From search to enquiry** · Keep

   Keep the existing three illustrations and working selector. Follow one example from a Google search to a product page and a WhatsApp question. This shows the digital part of the offer. Keep the steps readable without interaction.
4. **Selected work** · Keep

   Retain the project switcher. Show ELS MBSTU as community work and Unseen Japan and OmniMorph as free projects. Keep the desktop and phone views, attribution and working links. **Explore all work** opens `/work`.
5. **Businesses across sectors** · Adjust

   Reuse the existing venture row. Add sector and relationship below each approved name. Keep dormant brands clearly marked. **Explore our businesses** leads to `/ventures`. Show WOVRIKO only once cleared for public introduction.
6. **Community and partners** · Adjust

   Keep the existing two routes. **Community and CSR** leads to `/community` for social contributions. **Partner with Shafol** leads to `/partners` for independent businesses.
7. **Before we talk** · Reuse

   Reuse two FAQ answers. “Can I start with just an idea?” links to the training page. “How do you prepare a quote?” links to `/pricing`. **All questions** opens `/faq`.
8. **What are you building?** · Keep

   Close with the existing invitation and **Book a meeting**. Give a visitor with a running business room to describe a problem in Contact.

**Leave out** package grids, the founder portrait, a list of every demo, internal partner arrangements and claims about international scale. Keep future channels and unconfirmed services off the homepage.

## Solutions

`/services` · Reuse the existing services page. Make it the entry to all three offers and the detailed home for digital setup.

1. **Business solutions** · Adjust

   Start with “Tell us where you are in your business.” Reuse the three choices from Home. Route new founders to `/start-a-business` and existing owners to `/business-consulting`. **Set up my digital channels** jumps down this page.
2. **Your digital setup** (`#digital`) · Add

   Show one customer journey. A person sees a Facebook post, opens the product page, asks a question on WhatsApp and gets an answer from the team. Agree who owns each step. The new link targets this section on the existing page.
3. **Websites and catalogues** (`#catalogue`) · Adjust

   Keep the catalogue illustration. Explain the fit of a landing page, portfolio, service website or catalogue. Follow a visitor from category to item to enquiry. Link **See business demos** to `/demos#local`.
4. **Business profiles and content** (`#address`) · Adjust

   Show a consistent business identity across Facebook, LinkedIn and Google Business Profile. Explain page setup, contact details, descriptions, approved photos, content planning and the website link. Choose only the channels the customer uses. Link `/contact?topic=profiles`.
5. **WhatsApp, bookings and automation** (`#connect`) · Adjust

   Separate the current editable chat link from automation proposed for a business. Illustrate a customer asking about a size, receiving an agreed acknowledgement and reaching a person for availability. Identify the trigger, authorised response, recipient, handover and fallback. Confirm platform access, feasibility and any provider costs before offering automation.
6. **Already have a website?** · Keep

   Keep the current review path. Ask for a public page and the task the customer could not complete. **Discuss an existing website** opens `/contact?topic=existing`.
7. **Run it yourself** · Add

   Show the handover tasks. The owner practises changing an item, checking an enquiry and assigning a reply. Define who maintains each account. Link to `/work`, `/pricing` and the optional website planner at `/tools`.
8. **Discuss your digital setup** · Reuse

   Use the existing meeting button with the proposed destination `/contact?topic=digital`. Let the owner describe several channels in one message.

**Leave out** duplicate platform pages, mandatory bundles, unverified automation claims, advertising promises and guaranteed rankings or sales. A person can ask for advice before commissioning a website.

## Start a business

`/start-a-business` · Proposed new page for a first-time entrepreneur. Teach the owner how to move from an idea to an operating business. Use the existing page introduction, ordered rows and Contact form.

1. **Start a business** · Add

   “Bring the idea you have, even if you haven’t chosen a name yet.” **Talk about my idea** opens `/contact?topic=start`.
2. **Who will buy it?** · Add

   Help the founder identify a customer, the need and the smallest way to check interest. Show a hypothetical hoodie maker asking buyers about fit, fabric and sizes before deciding what to make.
3. **Shape the first offer** · Add

   Outline the product or service, how it will be sourced, what it costs to deliver and how the owner might set a price. Use a blank exercise. Keep unverified figures out.
4. **Practise running the business** · Add

   Show the training through one sample order. The founder answers a question, records a choice, checks availability, confirms delivery and handles a change. Explain what the founder does and where Shafol guides them.
5. **Prepare for launch** · Reuse

   Make a short checklist of brand material, an initial offer, customer contact and who fulfils the order. Link to `/services#digital` for the channels and tools that fit this business.
6. **Review the first enquiries** · Add

   Compare what customers asked with what the business explained. Pick one change for the next attempt. Link `/business-consulting` if a recurring problem appears.
7. **Discuss my starting point** · Reuse

   Reuse the meeting form with the start topic. Ask for an idea, potential buyer and biggest uncertainty. If the founder wants a co-founding arrangement, offer `/ventures#founders` separately.

**Leave out** enrolment fees, fixed course lengths, credentials, guaranteed sales and automatic equity arrangements. Describe the training path as work to agree with each founder.

## Business consulting

`/business-consulting` · Proposed new page for a running business. Start with a specific difficulty and help the owner decide what to investigate.

1. **Where is your business getting stuck?** · Add

   Give recognisable choices. People cannot find the offer, enquiries fail to turn into orders, replies are delayed, or deliveries are difficult to track.
2. **Follow one customer** · Add

   Trace discovery, comparison, enquiry, reply, order and fulfilment. Ask where the customer stopped and who was responsible for the next action.
3. **Find the cause** · Add

   Use a clearly labelled example. A clothing seller receives the same size questions repeatedly. Check whether the size guide is visible, the team can check stock and someone owns the reply. Avoid assuming the cause.
4. **Choose the first fix** · Add

   Show a sample action plan with the issue, evidence, one change, a named role and a check for the next review. A size guide or clearer reply process might be enough.
5. **Put the change into practice** · Reuse

   Explain the choice between coaching the owner, adjusting the process and setting up a digital tool. Use `/services#digital` only if the problem calls for it.
6. **Review what changed** · Add

   Agree on an observable measure such as unanswered enquiries or repeated size questions. Compare the owner’s actual records after a change. Keep examples free of invented performance figures.
7. **Discuss a business problem** · Reuse

   Open `/contact?topic=consulting`. Ask what the owner expected, what happened and what they have tried. Keep any private business records out of the initial message.

**Leave out** a compulsory website purchase, an instant diagnosis, invented case studies and promises to recover a fixed amount of revenue.

## Businesses

`/ventures` · Reuse the Ventures directory for brands across sectors. Let a visitor see what a business does, its relationship to Shafol and whether it is operating.

1. **Businesses and ventures** · Adjust

   Introduce the sectors. Separate business activity from ownership. Show the operating status and Shafol’s role below the name. List only cleared entries in the public index. Keep each existing brand link.
2. **Footwear** (`#jazura`) · Keep

   Retain Jazura’s storefront view and locked original logo. Use “Wear Your Aura” as its own brand line if included. Explain the reused denim footwear and Shafol’s founding role alongside the individual founders. Keep **Visit Jazura** once its destination is confirmed.
3. **Apparel** · Hold

   Reserve **WOVRIKO** for clothing, starting with hoodies. Keep it as a planned brand in the working directory. The public introduction needs approved identity, role, launch status and material. Reuse the brand entry layout. Avoid a fabricated product collection, shop link or opening date.
4. **Food and beverage** (`#teaverse`) · Keep

   Keep the TeaVerse story about tea and food in Cumilla with partners. Mark its inactive status. Show history only until the owners confirm any relaunch.
5. **Handmade crafts** (`#shilpo`) · Keep

   Keep the Shilpo BD entry about crafts in Tangail with its paused status. Any transfer remains unconfirmed.
6. **Build a venture together** (`#founders`) · Adjust

   Explain the co-founding path separately from training and consulting. Ask what each founder brings and how roles, decisions, costs and ownership would be agreed in writing. Link **I need help starting** to `/start-a-business`.
7. **Tell us about your venture** · Keep

   Reuse `/contact?topic=venture` for a co-founding conversation. A paid service goes through Solutions.

**Leave out** unsigned stakes, completed acquisition claims, old menus, inactive shopping links and a blanket claim that Shafol owns every brand. B2B partners, social projects and client work have their own places.

## Work

`/work` · Let visitors inspect what Shafol has built and understand its role.

1. **Our work** · Keep

   Offer jump links for Community (`#community`), Free projects (`#open`), Website demos (`/demos`) and Businesses (`/ventures`).
2. **English Language Society of MBSTU** (`#els`) · Keep

   Label it “Community website”. Let a visitor see how students find an event, meet the committee and practise English. Use real desktop and mobile views. Offer **Visit ELS MBSTU** and **Community and CSR**.
3. **Free projects** · Keep

   Give each project its own row. **Unseen Japan** (`#japan`) shows exploring a map and planning a trip. Retain the required image credit. **OmniMorph** (`#omni`) shows a supported image conversion. Link directly to each project.
4. **Website demos** · Keep

   Keep FizzHouse and Orbit as the two fictional examples, showing a drinks brand and a product planning tool. Include the word “demo” by each name. **Explore all demos** opens `/demos`.
5. **What would your customers need?** · Adjust

   Invite the visitor to mention one feature in a meeting request. Link to `/contact?topic=new`.

**Leave out** private club previews, invented outcomes and an empty client showcase. Add commercial work only after a genuine paid engagement and permission to show the contribution. Use ELS as evidence of community work only.

## Community and CSR

`/community` · Make the existing Community page the home of Shafol’s corporate social responsibility work. Use “Community” in the main menu.

1. **Community and social responsibility** · Adjust

   Explain how helping a community organisation share information can benefit members. Begin with a student looking for an event, a committee contact or a learning resource.
2. **English Language Society of MBSTU** · Reuse

   Feature ELS MBSTU as a community contribution. Reuse its record and a single real screenshot. Say what Shafol contributed, what members can do and who runs the organisation. Link to `/work#els` for the portfolio view.
3. **How a community project works** · Adjust

   Describe a group identifying a need, approving its material, agreeing on the support and choosing a person to maintain it. Leave room for other documented social initiatives as they happen.
4. **Continuity and costs** · Adjust

   Cover updates, account ownership and handover to the next committee. Discuss capacity, hosting and domain arrangements individually.
5. **Discuss a community project** · Adjust

   Reuse `/contact?topic=community`. Ask for the organisation, whom it serves and the issue it needs help with. Explain that requests are reviewed.

**Leave out** automatic acceptance, impact totals without evidence, endorsements, public applicants and the seven direct-link previews including CRC. ELS is a community example. Its own society retains its identity.

## Pricing

`/pricing` · Explain what determines the quote and who pays for what.

1. **How pricing works** · Adjust

   Keep “We quote for the work your business needs.” Use **Discuss a quote** for `/contact`. Ask what kind of support the owner wants before asking about pages.
2. **Training, consulting and digital setup** · Add

   Describe the factors separately. Founder training depends on the stage and tasks to practise. Consulting depends on the problem and the review needed. Digital work depends on channels, content, integrations and account access. Link each to its own starting point. Keep all charges subject to a written scope.
3. **Website examples** · Keep

   Keep the working three-way selector and its existing destinations. Show one example at a time. Stack the examples if the control is unavailable.

   | Choice | Explain what changes the work | Next step |
   |---|---|---|
   | Service website | Distinct services, examples and quote requests | **Plan a service website** opens `/tools?goal=0&goal=2` with services and quotes selected. |
   | Product catalogue | Sizes, colours, photography and updates | **Plan a catalogue** opens `/tools?goal=1&goal=5` with catalogue and WhatsApp selected. |
   | Existing website | The affected page and what a customer tried to do | **Discuss an improvement** opens `/contact?topic=existing` directly. |
4. **What you can prepare** · Keep

   Keep the existing materials row about photos, descriptions and brand files. Offer the optional `/tools` planner. Ask about the person who approves changes during the conversation.
5. **Domain and hosting** · Keep

   Explain that the customer registers in their own name and pays the provider directly. Distinguish these costs from building the website.
6. **After launch** · Adjust

   Expand the existing support sentence in the written proposal row. Give an example, such as a product update, and explain that ongoing help is agreed separately.
7. **What goes in writing** · Adjust

   List agreed activities, supplied material, responsibilities, price, timing, payment, exclusions and handover. Direct the visitor to `/terms` and `/faq`. Repeat **Discuss a quote**.

**Leave out** old prices, discounts, deadlines, refund formulas, revision allowances and package quantities. Once approved together, insert a comparison after the introduction with the price, inclusions, exclusions and terms adjacent. Keep one source for those facts.

## Contact

`/contact` · Give every visitor one place to ask a question or request a conversation.

1. **Contact Shafol** · Adjust

   Keep the existing form and Bangla brand line. Use **Book a meeting** for a meeting and **Ask a question** for a question. Keep the timing explanation and WhatsApp. Offer `/tools` to website visitors only.
2. **How can we help?** · Keep

   Offer “Request a meeting” and “Ask a question”. A meeting can include preferred time and time zone in the message. A question needs neither. Visitors can change either choice.
3. **Your details** · Keep

   Ask for a name, one email or phone number and an optional business or organisation. Use permanent labels above inputs, with errors directly underneath.
4. **What would you like to discuss?** · Adjust

   Show a topic selector and an editable message. Carry the visitor’s selection from a previous page. A visitor may replace it.
5. **Before sending** · Keep

   Link to `/privacy`. Ask people to leave out passwords, payment details and private documents. Label the button **Send request** or **Send question** to match the selected action.
6. **After sending** · Adjust

   Confirm receipt only after the request is saved. Replace the form with the appropriate message and a way home. Keep the surrounding page in place.

| Entry point | Destination on Contact | Suggested message prompt |
|---|---|---|
| Home or general meeting | `/contact` | Where do you need help? |
| Starting a business | `/contact?topic=start` | What is your idea and who might buy it? |
| Business consulting | `/contact?topic=consulting` | Where are you stuck and what have you tried? |
| Digital setup and WhatsApp | `/contact?topic=digital` | Which channels do you use and where should enquiries go? |
| New website, demo or website quote | `/contact?topic=new` | What should a customer be able to do? |
| Existing website | `/contact?topic=existing` | Which page is causing trouble? |
| Profiles and content | `/contact?topic=profiles` | Where do customers find you now? |
| Co-founding a venture | `/contact?topic=venture` | What are you building and what do you bring? |
| Partner | `/contact?topic=partner` | Which part of the project needs another team? |
| Community group | `/contact?topic=community` | Who uses the site and who approves updates? |
| FAQ, privacy or accessibility help | `/contact?topic=other&intent=question` | What would you like us to help with? |

Keep the seven working topics and add `start`, `consulting` and `digital` to the same selector and validation list. Group choices by business help, website work and working with Shafol. The question shortcut is proposed. The current draft reads the topic. Add the intent selection so **Ask a question** opens in the right mode. Keep unknown values editable using the default form. Only known choices belong in URLs. Keep names, contact details and message text out of links.

| State | What the visitor sees |
|---|---|
| Missing or invalid field | Explain how to fix it, keep every entry and focus the first error. |
| Sending | “Sending…” with repeat submission blocked. |
| Meeting request received | “Request received. We’ll contact you to agree on a time.” |
| Question received | “Question received. We’ll reply using the contact details you provided.” |
| Request limit | Show the wait time the service returns. Keep the message. |
| Timeout or service error | “We couldn’t confirm your request. Your message is still here.” Offer retry and WhatsApp. |
| Form unavailable before opening | Explain the temporary limit and offer WhatsApp directly. Hide the unusable submit action. |

**Leave out** a public calendar, identity documents, attachments, automatic subscriptions and compulsory budget questions. No confirmation should imply a reserved time. WhatsApp opens a draft with a neutral greeting. Never transfer form entries to it automatically.

**The hosted form needs a request limiter before launch.** An offline check returned HTTP 503 before the handler read a message. Connect the limiter and verify storage and replies. Until the form is ready, use the WhatsApp fallback above.

## Project planner

`/tools` · Keep the optional planner for website projects. Send training and consulting visitors straight to their chosen Contact topic.

1. **Plan your website** · Adjust

   Explain that choices create an editable draft. Put **Go straight to Contact** beside the introduction.
2. **What should visitors be able to do?** · Keep

   Use six checkboxes. In order, the options are understand services, browse a catalogue, ask for a quote, request an appointment, find a location and use WhatsApp.
3. **Prepare my enquiry** · Keep

   Pass only the selected option numbers to Contact. For a catalogue and WhatsApp, open `/contact?goal=1&goal=5` with the new website topic. The next screen shows a draft the visitor can edit.

   > I want visitors to be able to
   >
   > - Browse a catalogue
   > - Get in touch on WhatsApp

4. **Review before sending** · Keep

   Show the brief in the existing Contact message field. Back restores the choices. With nothing selected, allow an empty enquiry form. If scripts are off, explain how to add the choices manually.

**Leave out** price calculations, lead capture on this page and automatic sending. Free tools such as OmniMorph belong under Work.

## Website demos

`/demos` · Help an owner find an example similar to their business.

1. **Website demos** · Keep

   Say that the businesses, results and reviews are fictional. Ask visitors to use sample details only.
2. **Find a demo** · Keep

   Provide a keyword field, category selector, live result count and **Reset**. A search for “restaurant” should make a relevant example easy to find.
3. **Browse by category** · Keep

   Keep the inventory in these four groups. Counts are internal checks for this plan. Calculate visible counts from the items on screen.

   | Collection | Section | Examples | Items |
   |---|---|---|---|
   | Local businesses | `#local` | SwadGhar Restaurant, Alpona Beauty Parlour | 6 |
   | Creative tools | `#creative` | Canvasly, Reelcraft | 7 |
   | Work and technology | `#technology` | Orbit, Flowpad | 11 |
   | Commerce and travel | `#commerce` | Shopbase, Staynest | 3 |

4. **Preview each example** · Adjust

   Use one screenshot, name, subject and a labelled link such as **View SwadGhar demo**. Returning should restore the results and scroll position. With scripts off, show all four sections and jump links.
5. **No matches** · Keep

   Offer **Reset filters** and restore focus to search. Hide a broken destination until it has been checked again.
6. **Which idea fits your business?** · Keep

   Suggest naming the example and one useful feature. Link to `/contact?topic=new`.

**Leave out** private community previews and separate detail pages for each of the 27 examples. A demo never counts as a paid client or an operating business.

## B2B partnerships

`/partners` · Invite independent organisations to discuss working together. Focus the public page on what the two teams can accomplish.

1. **Partner with Shafol** · Adjust

   Invite businesses with complementary services or sector expertise. A visitor should know whether to propose a collaboration or request help as a customer.
2. **Where we can work together** · Adjust

   Use one hypothetical example of a team with design expertise collaborating with a team that handles the website and enquiries. Describe the customer benefit. Link to `/services` and `/work`.
3. **What each team brings** · Adjust

   Ask for the area of expertise, a non-confidential example of prior work and a contact person. Explain that both sides agree on responsibilities before work starts.
4. **Working with customers** · Adjust

   Explain who will answer customer questions and how the customer will know which business is responsible. Explain any involvement that affects their choice or information.
5. **Discuss a partnership** · Reuse

   Use `/contact?topic=partner`. Founders looking to co-found a venture can use `/ventures#founders`.

**Leave out** workload levels, internal assignment rules, margins, proposed partner names and unsupported client logos. Keep the operating arrangements in the private plan.

## About

`/about` · Explain who is responsible for the work and why Shafol began.

1. **About Shafol** · Keep

   Start in Tangail, Bangladesh. Describe the problem of finding a business online and knowing how to reach it. If the Tangail illustration is used, describe it as an illustration.
2. **How Shafol works today** · Reuse

   Reuse the existing paragraph on digital work. Introduce founder training, business consulting and the sector directory alongside it. Link to `/services`, `/ventures` and `/work`.
3. **Md. Nazmul Hasan Bhuiyan** · Keep

   Introduce the founder below the opening. Use a short factual account of why he started Shafol and one approved portrait.
4. **The team** · Hold

   Include a compact list only for people with confirmed names, roles and consent. Text is enough when a photograph is unavailable. Omit the section while details are pending.
5. **Ways to work with us** · Adjust

   Use links for starting or improving a business, buying digital services, building a venture, partnering with Shafol and community work. End with **Book a meeting**.

**Leave out** invented milestones, corporate scale claims, internal personas, synthetic staff portraits and personal employment presented as company work.

## FAQ

`/faq` · Answer questions that come up before a conversation.

1. **Frequently asked questions** · Adjust

   Add jump links to the groups below. Each question expands in place, works with a keyboard and stays readable when scripts are off.
2. **Getting started** · Adjust

   “Can I start with just an idea?” points to `/start-a-business`. “What if I already have a business?” links to `/business-consulting`. Retain the website and preparation questions under digital setup.
3. **Cost and timing** · Adjust

   “How do you prepare a quote?” explains that cost depends on the agreed work and points to Pricing. “How long will it take?” explains that scope, material and approvals shape the schedule.
4. **Ownership and updates** · Adjust

   “Who owns the domain?” says the customer keeps the account and pays the provider. “Who updates the site?” explains that handover and ongoing help are agreed separately.
5. **Other ways to work together** · Adjust

   Explain where founders, partner teams and community organisers should start. Link to their own pages.
6. **Meetings** · Adjust

   “Does this reserve a time?” explains the confirmation step. End with **Ask a question** in Contact’s question mode.

**Leave out** duplicate price lists, lengthy service descriptions and an additional form. Home reuses the starting point and pricing answers from this page.

## Privacy

`/privacy` · Help visitors understand how an enquiry is handled.

1. **How we use your details** · Keep

   Identify the form and the scope of the notice.
2. **Information collected** · Adjust

   List the submitted fields, submission time and any operational information actually kept for duplicate checks and abuse prevention.
3. **Purpose and access** · Adjust

   Explain how a request reaches the people answering it. Describe storage, providers, access and retention only after checking the real service.
4. **Other services** · Adjust

   Explain what happens when someone opens WhatsApp or another project. Document any analytics or cookies actually used.
5. **Questions and corrections** · Adjust

   Link to Contact in question mode. Include the approved review date when available.

**Leave out** invented retention periods, blanket confidentiality promises and claims about systems that have not been verified. Final wording depends on the chosen production setup.

## Terms

`/terms` · Clarify what visitors can rely on when using this website.

1. **Using this website** · Keep

   Define what the page covers in plain English.
2. **Examples and project credit** · Keep

   Explain fictional demo material, external destinations and who to ask before reusing work.
3. **Enquiries and agreements** · Adjust

   A request starts a conversation. Scope, fees, timing, ownership and support belong in an agreed proposal. Link `/pricing`.
4. **Questions about these terms** · Adjust

   Offer the question route to Contact and a reviewed date once confirmed.

**Leave out** unsigned contract text, unapproved payment and refund terms, and claims to own every linked project. Review any final terms before public use.

## Accessibility

`/accessibility` · Explain useful controls and provide a route to report a barrier.

1. **Using Shafol comfortably** · Keep

   Describe keyboard access, skip navigation and closing the mobile menu.
2. **Reading and motion** · Keep

   Explain zoom, the pause control and the still version of the doorway scene.
3. **Known limitations** · Hold

   Include only observed barriers and a practical alternative where available.
4. **Report an issue** · Adjust

   Open Contact in question mode. Ask for the page, attempted task and optional browser or device. Give WhatsApp as a fallback if the form itself is the problem.

**Leave out** compliance badges, certification claims and promises about external sites.

## Site map

`/sitemap` · Give visitors a complete text index.

1. **Site map** · Keep

   Offer a direct Home link.
2. **Business support** · Adjust

   List Solutions, Start a business, Business consulting, Pricing, Project planner and FAQ.
3. **Explore our work** · Adjust

   List Businesses, Work, Website demos and the Community page.
4. **About Shafol** · Adjust

   List About, B2B partnerships and Contact.
5. **Site information** · Adjust

   List Privacy, Terms and Accessibility. Represent Site map as the current page.

**Leave out** admin screens, form results, filters, redirects and previews. Generate this view and the XML list of public URLs from the same approved inventory. Keep the XML file separate from the visitor page.

## Missing page

**Page not found** is a recovery state with an actual 404 response. Keep the normal header and footer. Explain that the address may have changed. Give **Back to Shafol** and **View site map** as visible links. Retain the existing illustration. Avoid automatic forwarding or a fake success page.

## Future sectors

Keep a record of each planned business or channel now. Show a public link only when there is a real destination and permission to present it. The following outlines sit outside the 18-page proposal.

### Education and study abroad

**Proposed address** `/study-abroad`. This could start as a service delivered by an independent education consultancy. List it in Solutions only after the responsible provider, scope, costs and referral process are clear.

1. **Studying abroad**. Introduce the kind of help available and name the actual provider once authorised.
2. **Who can help with what**. Explain Shafol’s introduction role, the consultant’s responsibilities and what a student should expect before deciding.
3. **What to prepare**. Ask for the intended subject, study level and questions. Keep passports, identity documents and financial records out of this first conversation.
4. **How an introduction works**. Explain any costs and what information would be shared with whom. Obtain the student’s permission before sharing details.
5. **Ask about study support**. Add a dedicated topic to the existing Contact form only when a responsible recipient is ready. Never imply guaranteed admission, funding or visa outcomes.

Keep this service outside the owned brand directory while it is partner-led. If Shafol later operates its own documented education business, link that approved business record to this service.

### Media and YouTube channels

**Proposed address** `/channels`. Start with an approved channel link on its relevant sector entry. Create the directory when several live channels need a shared home. Link it from Businesses and the footer. Keep video hosting on YouTube.

1. **Channels by subject**. Group verified channels by what viewers want to watch. Possible subjects include entrepreneurship, food, clothing, footwear and travel. These are proposed subjects only.
2. **Channel profile**. Reuse one record for the official channel name, purpose, language, audience, owner or operator, sector and verified YouTube link.
3. **Start watching**. Show one rights-cleared preview and a descriptive video link per channel. Avoid autoplay or an empty video feed.
4. **Explore the related business**. Link to a relevant service, project or brand only where the relationship is real. Keep editorial projects separate from commercial endorsements.

### Growing the business directory

Keep sector, business relationship and operating status as separate fields. A clothing business can be planned, a food business can be paused and a footwear brand can have several founders. None of these facts alone proves ownership.

| Subject | First home | Public action when ready |
|---|---|---|
| Footwear | Jazura in Businesses | Visit the verified storefront |
| Clothing and hoodies | WOVRIKO in the private directory | Introduce the brand when cleared, then link to a working destination |
| Food and beverage | TeaVerse history in Businesses | Read the history while inactive |
| Handmade crafts | Shilpo BD history in Businesses | Read the story while paused |
| Education | Future partner-led service in Solutions | Request an introduction with permission |
| Media | Future channel directory by subject | Watch a verified channel |
| Social responsibility | Community and CSR | Read an approved project story or discuss a community need |

When a sector gains several active brands, add a sector page with a short introduction, the brand list, genuine relationship labels and links. Until then, a single entry is enough. Do not create a separate Shafol storefront for a brand that already has one.

## Private admin

The directory and page renderer already support editable content and a featured project. Reuse those parts. The protected interface, access checks and saved draft workflow are still missing from this checkout. Keep the workspace outside navigation and both site maps.

| View | What the operator sees | Boundary |
|---|---|---|
| Access | Sign in, access denied, session expired and sign out | Check permissions on the server before returning private data. |
| Overview | Draft changes, missing approvals and links that need review | Show only recorded items. Omit vanity charts. |
| Page copy | Choose a page, edit its introduction or service description and preview the result | Keep the brand line, factual status and contact destinations protected. |
| Directory | Filter by sector, relationship and status. Review a brand, channel, project, person or demo and where it may appear. | Keep ownership evidence and internal notes private. |
| Featured work | Choose from cleared projects and check the Home preview | Exclude fictional work and private entries from the main feature. |
| Review | Compare original and proposed text, inspect desktop and mobile, save a draft or return to editing | A saved draft never publishes itself. Public release requires separate approval. |
| Enquiries | A separately authorised view can show the request, topic, time and follow-up status | Keep unavailable until access, routing and retention are confirmed. No automatic reply. |

**Partner work stays private.** When workload or expertise calls for a partner, agree on scope, capacity, responsibilities and information sharing internally. Keep the client informed where their work or data is affected. Do not turn this procedure into website copy.

**Maintain one record per item.** Record the name, type, sector, Shafol’s role, operating status and approved description. Attach any permitted image, destination and clearance for each placement. Hide missing links. When a record becomes private, remove its public references from every view at the next approved release.

| Material | Where to list it | Limits |
|---|---|---|
| WOVRIKO | Private until authorised | Planned apparel brand, including hoodies. No operating or ownership claims. |
| Jazura, Shilpo BD, TeaVerse | Businesses | Distinguish active collaboration from paused history. Use only approved descriptions. |
| ELS MBSTU | Community and CSR | Work and Home may show shorter views of the same approved contribution. |
| Unseen Japan and OmniMorph | Work | Identify them as free projects. Link out to use them. |
| Fictional examples | Website demos | Work may feature two. Keep community previews private. |
| Paid clients and confirmed partners | Work or B2B partnerships when evidence exists | Keep empty categories hidden. |
| Proposed ventures, sister concerns, acquisitions, collaboration arrangements and media properties | Private directory until documented and cleared | Create public sections only when there is something verified to show. |
| Talent pool, unreleased tools and personal roles | Outside the public launch | Exclude recruitment promises, prototypes and a founder’s past employers from the business list. |

## Visitor paths

| Visitor | Route | Successful end |
|---|---|---|
| First-time founder | Home, Start a business, Contact | Describes an idea and asks about practical training. |
| Owner with enquiries but few orders | Home, Business consulting, Contact | Can explain where customers stop before deciding what to buy. |
| Business using several platforms | Home, Solutions, Digital setup, Contact | Identifies the channels and how enquiries should be handled. |
| Owner with a broken form | Solutions, Existing website, Contact | Can describe the problem without selecting a package. |
| Seller comparing catalogues | Pricing, Project planner, Contact | Reviews an editable catalogue and WhatsApp brief. |
| Visitor browsing examples | Work, Website demos, category, external demo | Returns to the same filtered list. |
| Visitor interested in a brand | Businesses, sector, brand entry | Sees the brand’s actual status and a link where appropriate. |
| Potential co-founder | Businesses, For founders, Contact | Sees the venture prompt. |
| Independent specialist | Home, B2B partnerships, Contact | Introduces their capabilities under the partner topic. |
| Club organiser | Community and CSR, ELS example, Contact | Asks about their organisation under Community. |
| Visitor reporting a barrier | Accessibility, Contact | Can ask a question without requesting a meeting. |
| Visitor following an outdated link | Missing page, Site map | Can reach every public section again. |

Make all 17 destinations beyond Home directly reachable through the header or footer. The paths above are optional reading sequences. Every enquiry path ends at the same form.

## Page relationships

The main site links connect the visitor’s need to the right next step. Study abroad and channel pages stay outside this diagram until they open.

```mermaid
graph TD
  H[Home] --> S[Solutions]
  H --> N[Start a business]
  H --> L[Business consulting]
  H --> W[Work]
  H --> P[Pricing]
  H --> V[Businesses]
  H --> A[About]
  H --> C[Contact]
  H --> B[B2B partnerships]
  H --> G[Community and CSR]
  H --> Q[FAQ]
  S --> N
  S --> L
  S --> W
  S --> P
  S --> C
  S --> T[Project planner]
  N --> C
  N --> L
  L --> C
  W --> D[Website demos]
  W --> G
  P --> T
  P --> Q
  P --> R[Terms]
  A --> B
  A --> G
  A --> V
  T --> C
  D --> C
  B --> C
  V --> C
  G --> C
  Q --> C
  C --> I[Privacy]
  X[Accessibility] --> C
  E[Missing page] --> M[Site map]
  M --> H
  subgraph Footer
    I
    R
    X
    M
  end
```

## Older links

The earlier router and article list contain 46 distinct addresses, including 18 guide topics. The index above covers the addresses that stay the same. The table below accounts for the remaining paths and the additional booking shortcut. These are historical records. Availability today is unverified.

| Address or group | Decision |
|---|---|
| The 16 existing addresses in the index | Keep every existing path. Normalise trailing slashes and HTML suffixes. Create only `/start-a-business` and `/business-consulting` as new public addresses in this plan. |
| `/book`, `/enquiry`, `/free-demo` | Keep the existing redirects to `/contact`. Preserve safe choices. The last name is an old address only. |
| `/bn`, `/bn/services`, `/bn/pricing`, `/bn/work`, `/bn/about`, `/bn/faq`, `/bn/contact` | Map each old address to its matching English page. The home equivalent is `/`. Avoid a duplicate language menu. |
| `/business-website`, `/portfolio-website`, `/landing-page` | Include business, portfolio and single-offer examples under `/services#catalogue`. Redirect there once those examples answer the old requests. |
| `/website-designer-tangail` | Cover local origin and services on About with a direct path to Solutions. Use `/about` only if it answers the original visitor need. Avoid inventing a local office. |
| `/whatsapp-order` | Explain how a product enquiry works under `/services#connect`. Link to WhatsApp there. Replace the old ordering promise with that explanation before redirecting. |
| `/blog` and `/blog/{slug}` | Preserve the addresses for reviewed guides. Keep the guide collection out of the first navigation until it is useful. Decide the fate of each older article before cutover. |

Use a permanent redirect only for an equivalent replacement. Avoid sending unrelated articles to Home or Contact. Where useful older material still serves visitors, retain it until the replacement is ready. Do not silently drop historical links during a launch.

### Guides after the first release

Start with the three most practical topics for a buyer. The index at `/blog` gets **Website guides**, a one-sentence introduction, a featured guide and a short list by task. Add **Guides** to the footer and Site map at that point. A search box can wait until the list becomes difficult to scan.

Each retained `/blog/{slug}` gets a descriptive question, a direct answer, a worked example, steps or a checklist, limitations, source and review date, then one relevant service or planner link. Give returning readers a link back to Guides. Exclude copied price tables and unsupported predictions.

The following 18 slugs come from the archived article list. They are editorial decisions for review. None is a new launch page or an instruction to remove published content.

| Older guide slug | Treatment |
|---|---|
| `domain-hosting-ownership` | First group. Explain who registers, renews and keeps access. Link to Pricing. |
| `landing-page-vs-website` | First group. Compare one offer with a business catalogue. Link to Solutions. |
| `mobile-first-business-website-bangladesh` | First group. Walk through a real phone task. Link to the planner. |
| `business-website-bangladesh` | Keep for a practical planning walkthrough if it adds to Solutions. |
| `website-designer-tangail-guide` | Keep as a local selection checklist only with specific, current guidance. |
| `portfolio-website-checklist` | Use as the main preparation guide for personal portfolios. |
| `student-portfolio-website` | Combine overlapping student advice here. |
| `student-portfolio-website-jobs-internships-bangladesh` | Merge into the student guide if the job examples are preserved. |
| `freelancer-portfolio-website` | Retain only with distinct advice on examples, credit and enquiries. |
| `portfolio-template-vs-custom-website-bangladesh` | Review for a useful comparison of editing, handover and ownership. |
| `portfolio-website-price-bangladesh` | Hold until all cost examples are accurate and approved. |
| `ai-website-builder-bangladesh-vs-website-designer` | Review the ownership and maintenance comparison. Remove stale tool claims from the draft. |
| `google-trends-category-keyword-research` | Hold for a verified example and an explanation of the data’s limits. |
| `appear-in-chatgpt-gemini-answers-bangladesh-business` | Hold for evidence. Avoid promises of inclusion in answers. |
| `ai-chat-whatsapp-inquiry-business-website-bangladesh` | Review as an enquiry design guide. Link to Solutions only for supported work. |
| `bangla-voice-search-website-optimization` | Hold for a verifiable example in an English-language guide. |
| `garment-buying-house-website-bangladesh-trust-checklist` | Hold for industry evidence and permission to use examples. |
| `ecommerce-website-bkash-nagad-bangladesh` | Hold for verified provider requirements and a clear limit on Shafol’s scope. |

### When to add another page

Give a subject a separate page when it answers a distinct question, has evidence of its own and offers a useful next step.

| Candidate | Where it belongs at first | What would justify a separate page |
|---|---|---|
| Individual service | A named section of Solutions | A distinct buyer need, a worked example and its own scope questions |
| Project case study | One project row in Work | Permission, the original problem, Shafol’s contribution and verifiable results |
| Individual brand | A status entry in Businesses | Enough approved history and material to explain the relationship without duplicating the brand’s own site |
| Team or careers | Confirmed people in About | A maintained staff directory or a genuine opening with an approved application process |
| News and articles | Reviewed guides only | An editorial owner and useful, dated material that someone will maintain |

Keep checkout, customer accounts, application tracking and a second enquiry system outside this release. Each would create an ongoing service obligation.

## Build order

This is the proposed order for the remaining work. Check for newer edits before each step. Keep working features and the existing styling.

1. **Connect the three owner journeys**

   Retain the current homepage, doorway and six-link navigation. Prepare the new Home choice, renamed links and Solutions introduction. Enable new destinations together with their content.
2. **Add the two missing pages**

   Use the existing layout for Start a business and Business consulting. Add their content to the current page list. Link the digital choice to the new section within Solutions.
3. **Extend the working contact form**

   Preserve the seven topics, quote examples and six planner goals. Add the three proposed topics and question intent. Test every path locally with sample data. Keep production writes off until the hosted safeguards are verified.
4. **Organise the businesses and community work**

   Preserve the brand records and their different relationships. Add a private WOVRIKO entry for apparel. Label the sector and status for each approved item. Reuse the ELS project in Community and CSR.
5. **Finish the remaining public copy**

   Adjust Pricing, About, B2B partnerships, FAQ and site information. Keep existing demos and free projects. Check every page, shared control, legacy link, site map and recovery path.
6. **Connect the private editor to the existing fields**

   Protect draft edits and enquiries separately. Test denied access, expired sessions and the private preview. Keep partner assignments internal.
7. **Review the release**

   Check desktop, mobile and thumbnail views, keyboard use, zoom, reduced motion and broken links. Confirm hosted intake, who receives requests, retention and rate limiting. Publication requires separate approval.

**Later expansion** follows the [future sectors](#future-sectors) plan. Keep the student support and channel directories out of public navigation until each has a verified offering.

Prepared 26 December 2026 in Dhaka using Nazmul’s business direction, the Shafol handover, local state, portfolio records and flagship working files. Older links were checked against the router and article inventory at `b053bcb`. This document proposes the architecture. It does not authorise publication, commercial terms or data sharing.
