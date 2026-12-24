/**
 * InnerPages.tsx
 *
 * Content data and presentational components for the Shafol inner pages:
 * services, work, pricing, ventures, about, faq, contact, privacy, terms,
 * accessibility, sitemap and 404.
 *
 * Styling contract: every className uses the ub- prefix and no CSS lives in
 * this file. The shell owns all styles for these hooks:
 *   ub-inner, ub-inner-hero, ub-inner-eyebrow, ub-inner-title,
 *   ub-inner-intro, ub-inner-blocks, ub-inner-block, ub-inner-heading,
 *   ub-inner-paragraph, ub-inner-list, ub-inner-list-item, ub-inner-links,
 *   ub-inner-link, ub-inner-cta, ub-inner-cta-text, ub-inner-cta-actions,
 *   ub-inner-button, ub-inner-button-primary, ub-inner-button-ghost
 *
 * Facts used here, and nothing beyond them: packages Tk 9,999 / 14,999 /
 * 24,999, care Tk 2,999 / 5,999 / 9,999 per month, 50 percent before and
 * 50 percent after, proof is ELS live, CRC preview, 27 labelled demos and
 * 0 commercial projects, WhatsApp 01521-749687.
 */

export const WHATSAPP_DISPLAY = '01521-749687';
export const WHATSAPP_HREF = 'https://wa.me/8801521749687';

export type InnerPageSlug =
  | 'services'
  | 'work'
  | 'pricing'
  | 'ventures'
  | 'about'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'accessibility'
  | 'sitemap'
  | '404';

export interface InnerPageLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface InnerPageBlock {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  links?: InnerPageLink[];
}

export interface InnerPageData {
  slug: InnerPageSlug;
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  blocks: InnerPageBlock[];
  cta?: {
    heading: string;
    text: string;
    primary: InnerPageLink;
    secondary?: InnerPageLink;
  };
}

const bookMeeting: InnerPageLink = {
  label: `Book a meeting on WhatsApp ${WHATSAPP_DISPLAY}`,
  href: WHATSAPP_HREF,
  external: true,
};

const seePricing: InnerPageLink = { label: 'See pricing', href: '/pricing' };
const seeWork: InnerPageLink = { label: 'See the work', href: '/work' };

export const INNER_PAGES: Record<InnerPageSlug, InnerPageData> = {
  services: {
    slug: 'services',
    path: '/services',
    eyebrow: 'Services',
    title: 'Your digital business, built end to end online.',
    intro:
      'Shafol builds the online side of a business as one system: the website, the profiles people find you on, the content that explains what you sell, and the WhatsApp path that turns a visitor into an enquiry.',
    blocks: [
      {
        heading: 'Website',
        paragraphs: [
          'A clear, fast website that says what the business does, what it costs and how to contact it. Pages are written for real customers first, then structured so search engines can read them properly.',
        ],
        list: [
          'Business, portfolio and landing pages',
          'Service and pricing pages with clear next steps',
          'Enquiry and WhatsApp contact paths on every page',
          'Basic search setup: titles, descriptions and sitemap',
        ],
      },
      {
        heading: 'Profiles people check before they call',
        paragraphs: [
          'Customers look at Facebook, Google and LinkedIn before they trust a business. We set those profiles up so the name, services, contact details and opening information match everywhere.',
        ],
        list: [
          'Facebook Page setup and clean-up',
          'Google Business Profile setup guidance',
          'LinkedIn company presence',
          'Consistent name, logo and contact details across profiles',
        ],
      },
      {
        heading: 'Content that explains the offer',
        paragraphs: [
          'Posts and page copy written in plain language, built around the questions customers actually ask. No inflated claims, no invented results.',
        ],
        list: [
          'Service descriptions and pricing copy',
          'Social post copy and poster direction',
          'Frequently asked questions drawn from real enquiries',
        ],
      },
      {
        heading: 'WhatsApp enquiry path',
        paragraphs: [
          'Most enquiries in Bangladesh arrive on WhatsApp. We connect the website and profiles to one number, with prefilled messages that tell you which service the customer is asking about.',
        ],
      },
      {
        heading: 'Monthly care',
        paragraphs: [
          'After launch, care plans keep the site and profiles updated. Care is Tk 2,999, Tk 5,999 or Tk 9,999 per month depending on scope, agreed in writing before the month starts.',
        ],
        links: [seePricing],
      },
      {
        heading: 'How a project starts',
        list: [
          'A short meeting to understand the business and the goal',
          'A written scope and price before any work begins',
          '50 percent to start, 50 percent on completion',
          'Domain and hosting stay in the client name, paid by the client',
        ],
      },
    ],
    cta: {
      heading: 'Start with a meeting, not a sales pitch.',
      text: 'Tell us what your business sells and where customers find you now. We will say plainly what we would build and what it would cost.',
      primary: bookMeeting,
      secondary: seeWork,
    },
  },

  work: {
    slug: 'work',
    path: '/work',
    eyebrow: 'Work',
    title: 'Proof, labelled honestly.',
    intro:
      'Shafol is early, and this page says so plainly. Community work is real and live, demos are labelled as demos, and commercial client work is still 0. Nothing here is dressed up as something it is not.',
    blocks: [
      {
        heading: 'Community: ELS MBSTU, live',
        paragraphs: [
          'The English Language Society of MBSTU website is live and in real use. It is a community project, built and maintained by Shafol, and it is the clearest example of our live work today.',
        ],
      },
      {
        heading: 'Community: CRC, preview',
        paragraphs: [
          'A preview site for Come For Road Child MBSTU. It shows the direction of the work and is labelled as a preview, not presented as a finished commercial launch.',
        ],
      },
      {
        heading: 'Demos: 27, labelled',
        paragraphs: [
          'Twenty seven demo sites across trades such as food, retail, services and software. Demos use sample content to show structure, layout and enquiry paths. They are never presented as client websites.',
        ],
        list: [
          'Sample businesses, clearly marked as demos',
          'Real page structures you can click through',
          'The same enquiry and WhatsApp paths a client site would use',
        ],
      },
      {
        heading: 'Commercial: 0, for now',
        paragraphs: [
          'Shafol has not completed a paid commercial project yet. The first genuine paid customer is the goal, and when that work exists it will be listed here as commercial, with the client permission.',
        ],
        links: [seePricing],
      },
    ],
    cta: {
      heading: 'Be the first commercial project on this page.',
      text: 'Packages start at Tk 9,999 with 50 percent before and 50 percent after. The scope is agreed in writing before work begins.',
      primary: bookMeeting,
      secondary: seePricing,
    },
  },

  pricing: {
    slug: 'pricing',
    path: '/pricing',
    eyebrow: 'Pricing',
    title: 'Fixed packages. No surprise numbers.',
    intro:
      'Three packages, priced in taka, with the scope agreed in writing before work starts. Payment is 50 percent before and 50 percent after. Domain and hosting are paid by the client, in the client name.',
    blocks: [
      {
        heading: 'Essential: Tk 9,999',
        paragraphs: [
          'For a simple, credible presence: one clear offer, the pages a customer needs to decide, and a direct way to contact you.',
        ],
        list: [
          'Core pages: home, about, services and contact',
          'WhatsApp contact path',
          'Basic search setup',
          'Profile details matched across Facebook and Google',
        ],
      },
      {
        heading: 'Professional: Tk 14,999',
        paragraphs: [
          'For a business with several services or products to explain. More pages, more structure, and content written around each offer.',
        ],
        list: [
          'Everything in Essential',
          'Separate pages for each service or product line',
          'Enquiry form alongside WhatsApp',
          'Content for launch posts',
        ],
      },
      {
        heading: 'Custom: Tk 24,999',
        paragraphs: [
          'For a structure that does not fit a package: more sections, special page types, or a build shaped around one specific goal. Scope is written down and priced before work begins.',
        ],
        list: [
          'Everything in Professional',
          'Custom page structure agreed in writing',
          'Extra sections scoped per project',
        ],
      },
      {
        heading: 'Monthly care',
        paragraphs: [
          'Care keeps the site and profiles current after launch. Choose the level that matches how often things change.',
        ],
        list: [
          'Care Essential: Tk 2,999 per month',
          'Care Growth: Tk 5,999 per month',
          'Care Partner: Tk 9,999 per month',
        ],
      },
      {
        heading: 'Terms, in plain words',
        list: [
          '50 percent before work starts, 50 percent on completion',
          'Scope and price agreed in writing before the first payment',
          'Domain and hosting paid by the client, registered in the client name',
          'Care plans are monthly, with the month scope agreed in advance',
          'No guaranteed sales or search rankings are promised, by us or anyone honest',
        ],
      },
    ],
    cta: {
      heading: 'Not sure which package fits?',
      text: 'Book a short meeting. We will look at what you sell and recommend the smallest package that does the job.',
      primary: bookMeeting,
      secondary: seeWork,
    },
  },

  ventures: {
    slug: 'ventures',
    path: '/ventures',
    eyebrow: 'Ventures',
    title: 'We build with partners, not just for clients.',
    intro:
      'Alongside paid client work, Shafol partners with early businesses that need a digital build more than they need another bill. Shafol brings the website, profiles, content and enquiry system. The partner brings the product and runs the operation.',
    blocks: [
      {
        heading: 'How the partnership works',
        list: [
          'Shafol builds and maintains the online side of the business',
          'The founding team keeps control of operations and decisions',
          'Shafol takes a minority share, agreed in a written agreement before work starts',
          'Terms, roles and exit conditions are written down, not left to memory',
        ],
      },
      {
        heading: 'Who it suits',
        paragraphs: [
          'A real product or service, a team that shows up, and a business that would grow if customers could find it, understand it and contact it easily. Ventures is not a discount route for ordinary client work; that is what the packages are for.',
        ],
        links: [seePricing],
      },
      {
        heading: 'What Shafol does not promise',
        paragraphs: [
          'No partner is promised sales, funding or success. Most early businesses struggle, and a website alone does not change that. What we promise is a serious build, honest numbers and work that is visible.',
        ],
      },
      {
        heading: 'Shilpo BD, paused',
        paragraphs: [
          'Shilpo BD is a handmade crafts business that ran before and is now paused. It sits under Shafol Ventures while an acquisition is in progress. Signatures are still pending, so nothing is claimed as completed, and no new posts are being made for it until it relaunches.',
        ],
      },
      {
        heading: 'Apply as a partner',
        paragraphs: [
          'Send a short message on WhatsApp: what the business is, who is on the team, what exists today and what you need built. If there is a fit, the next step is a meeting.',
        ],
      },
    ],
    cta: {
      heading: 'Building something real?',
      text: `Message us on WhatsApp at ${WHATSAPP_DISPLAY} with what you are building and what you need.`,
      primary: bookMeeting,
      secondary: seeWork,
    },
  },

  about: {
    slug: 'about',
    path: '/about',
    eyebrow: 'About',
    title: 'Shafol means successful. We build toward it.',
    intro:
      'তুমি সফল হলে, সফল হবে বাংলাদেশ. Shafol is a digital business solution from Tangail, Bangladesh, built on a simple belief: small businesses here deserve the same clear, credible online presence that large companies take for granted.',
    blocks: [
      {
        heading: 'What Shafol does',
        paragraphs: [
          'We build other businesses end to end online: website, Facebook, Google and LinkedIn presence, content, and the WhatsApp path that turns attention into enquiries. Paid packages for clients who want it done, and a ventures model for early businesses we partner with.',
        ],
        links: [
          { label: 'See services', href: '/services' },
          seePricing,
        ],
      },
      {
        heading: 'How we work',
        list: [
          'Scope and price in writing before work begins',
          '50 percent before, 50 percent after',
          'Domain and hosting in the client name, never held hostage',
          'No invented results, no borrowed client logos, no fake reviews',
        ],
      },
      {
        heading: 'Where we honestly stand',
        paragraphs: [
          'Shafol is early. The ELS MBSTU community site is live, a CRC preview is built, 27 labelled demos show the range of the work, and commercial client projects are still 0. We would rather show that plainly than inflate it.',
        ],
        links: [seeWork],
      },
      {
        heading: 'Founder',
        paragraphs: [
          'Shafol was founded by Md. Nazmul Hasan Bhuiyan, a BBA Management student at MBSTU in Tangail and President of the English Language Society of MBSTU. The community work on the work page, ELS live and CRC in preview, came first. Shafol is how that standard of work is now offered to businesses.',
        ],
      },
    ],
    cta: {
      heading: 'Talk to the founder directly.',
      text: `Meetings start on WhatsApp at ${WHATSAPP_DISPLAY}. No call centre, no script.`,
      primary: bookMeeting,
      secondary: seeWork,
    },
  },

  faq: {
    slug: 'faq',
    path: '/faq',
    eyebrow: 'FAQ',
    title: 'Questions, answered plainly.',
    intro:
      'The things business owners ask before starting. If your question is not here, ask on WhatsApp and get a straight answer.',
    blocks: [
      {
        heading: 'Which package fits my business?',
        paragraphs: [
          'Essential at Tk 9,999 suits a simple offer with core pages. Professional at Tk 14,999 suits several services or products, each with its own page. Custom at Tk 24,999 suits a structure that does not fit either. In a meeting we recommend the smallest package that does the job.',
        ],
      },
      {
        heading: 'How does payment work?',
        paragraphs: [
          '50 percent before work starts and 50 percent on completion. The scope and total price are agreed in writing before the first payment, so the second half is never a surprise.',
        ],
      },
      {
        heading: 'Who owns the domain and hosting?',
        paragraphs: [
          'You do. Domain and hosting are paid by the client and registered in the client name. If you ever leave Shafol, your site and domain leave with you.',
        ],
      },
      {
        heading: 'What proof does Shafol have?',
        paragraphs: [
          'Honestly stated: the ELS MBSTU community website is live, a CRC preview is built, there are 27 labelled demos, and commercial client projects are still 0. Demos are samples, never presented as client work.',
        ],
        links: [seeWork],
      },
      {
        heading: 'What is monthly care?',
        paragraphs: [
          'Care keeps your site and profiles updated after launch: Tk 2,999, Tk 5,999 or Tk 9,999 per month depending on how much changes each month. The scope for the month is agreed in advance.',
        ],
      },
      {
        heading: 'Do you guarantee sales or Google rankings?',
        paragraphs: [
          'No, and be careful with anyone who does. We build a clear, findable, credible presence and an easy contact path. What customers do next depends on your offer, price and service as much as the website.',
        ],
      },
      {
        heading: 'How do we start?',
        paragraphs: [
          `Book a meeting on WhatsApp at ${WHATSAPP_DISPLAY}. Bring what you sell and where customers find you now. You will leave with a recommended package and a written scope.`,
        ],
      },
    ],
    cta: {
      heading: 'Still deciding?',
      text: 'A short meeting costs nothing and ends with a clear recommendation, even if that recommendation is to wait.',
      primary: bookMeeting,
      secondary: seePricing,
    },
  },

  contact: {
    slug: 'contact',
    path: '/contact',
    eyebrow: 'Contact',
    title: 'Book a meeting. That is the whole process.',
    intro:
      'The fastest way to reach Shafol is WhatsApp. One message, one short meeting, one written scope. No forms that disappear into a void.',
    blocks: [
      {
        heading: 'WhatsApp',
        paragraphs: [
          `Message ${WHATSAPP_DISPLAY} with your business name, what you sell, and what you need built. A reply will propose a meeting time.`,
        ],
        links: [bookMeeting],
      },
      {
        heading: 'What to bring to the meeting',
        list: [
          'What your business sells, and to whom',
          'Where customers find you now: Facebook, Google, word of mouth',
          'Any existing page, profile or website links',
          'The one result you want most from going online properly',
        ],
      },
      {
        heading: 'What happens after',
        list: [
          'A written scope with a fixed package price: Tk 9,999, Tk 14,999 or Tk 24,999',
          '50 percent to start, 50 percent on completion',
          'Domain and hosting set up in your name',
        ],
        links: [seePricing],
      },
      {
        heading: 'Where we are',
        paragraphs: [
          'Shafol is based in Tangail, Bangladesh, and works online with businesses wherever they are.',
        ],
      },
    ],
    cta: {
      heading: 'Ready when you are.',
      text: `WhatsApp ${WHATSAPP_DISPLAY} and say what you are building.`,
      primary: bookMeeting,
      secondary: seeWork,
    },
  },

  privacy: {
    slug: 'privacy',
    path: '/privacy',
    eyebrow: 'Privacy',
    title: 'What we collect, and what we do with it.',
    intro:
      'This page explains, in plain words, how Shafol handles the information you share when you contact us or become a client.',
    blocks: [
      {
        heading: 'Information you send us',
        paragraphs: [
          'When you message us on WhatsApp or in a meeting, we receive what you choose to share: your name, business details, contact number and project requirements. We use it to reply, prepare a scope and deliver the work you asked for.',
        ],
      },
      {
        heading: 'What we do not do',
        list: [
          'We do not sell your information',
          'We do not add you to bulk message lists',
          'We do not publish your details as a client example without your permission',
        ],
      },
      {
        heading: 'Third party services',
        paragraphs: [
          'Conversations on WhatsApp, Facebook or Google are also subject to those platforms and their own privacy policies. Domain, hosting and profile accounts created for a project are registered in the client name, so the client controls them.',
        ],
      },
      {
        heading: 'Keeping and deleting information',
        paragraphs: [
          'Project records are kept while we work together and for a reasonable period after, for accounts and support. Ask on WhatsApp and we will delete contact details we no longer need.',
        ],
      },
      {
        heading: 'Questions',
        paragraphs: [
          `Privacy questions go to the same place as everything else: WhatsApp ${WHATSAPP_DISPLAY}.`,
        ],
        links: [bookMeeting],
      },
    ],
  },

  terms: {
    slug: 'terms',
    path: '/terms',
    eyebrow: 'Terms',
    title: 'The terms, without the fog.',
    intro:
      'These terms apply to Shafol packages, care plans and ventures partnerships. The written scope for your project is the controlling document; this page is the plain summary.',
    blocks: [
      {
        heading: 'Scope and price',
        paragraphs: [
          'Every project starts with a written scope and a fixed price: Essential Tk 9,999, Professional Tk 14,999 or Custom Tk 24,999, unless a custom quote is agreed in writing. Work outside the scope is quoted before it is done, never billed by surprise.',
        ],
      },
      {
        heading: 'Payment',
        list: [
          '50 percent before work starts',
          '50 percent on completion of the agreed scope',
          'Care plans: Tk 2,999, Tk 5,999 or Tk 9,999 per month, scope agreed in advance',
          'Domain, hosting and other third party costs are paid by the client, in the client name',
        ],
      },
      {
        heading: 'Client responsibilities',
        list: [
          'Provide accurate business information, prices and contact details',
          'Confirm you have the right to use any text, photos or logos you supply',
          'Review drafts and give consolidated feedback within a reasonable time',
        ],
      },
      {
        heading: 'Ownership',
        paragraphs: [
          'On full payment, the delivered website content and design are yours to use for your business. Accounts, domain and hosting registered in your name remain yours at all times.',
        ],
      },
      {
        heading: 'No guaranteed outcomes',
        paragraphs: [
          'Shafol builds a clear, credible online presence. Sales, enquiries and search rankings depend on factors outside any builder control, and no such outcome is guaranteed.',
        ],
      },
      {
        heading: 'Ventures partnerships',
        paragraphs: [
          'Ventures work is governed by its own written agreement covering share, roles and exit conditions, signed before build work begins. Nothing in a chat message replaces that agreement.',
        ],
        links: [{ label: 'About ventures', href: '/ventures' }],
      },
      {
        heading: 'Questions about these terms',
        paragraphs: [
          `Ask before you sign anything. WhatsApp ${WHATSAPP_DISPLAY} reaches the founder directly.`,
        ],
        links: [bookMeeting],
      },
    ],
  },

  accessibility: {
    slug: 'accessibility',
    path: '/accessibility',
    eyebrow: 'Accessibility',
    title: 'Built to be usable by everyone we can reach.',
    intro:
      'Shafol aims for websites that work with keyboards, screen readers, small screens and slow connections. This page states the aim honestly: it is a working standard, not a certification claim.',
    blocks: [
      {
        heading: 'What we aim for',
        list: [
          'Clear headings in a logical order on every page',
          'Text alternatives for meaningful images',
          'Readable contrast between text and background',
          'Links and buttons that say where they go',
          'Pages that remain usable on small screens and slow networks',
          'No essential information locked inside an image alone',
        ],
      },
      {
        heading: 'Known limits',
        paragraphs: [
          'Demo sites use sample content and may not meet every aim above. Third party embeds, such as maps or social feeds, are controlled by their providers. Where we find a barrier on a live page, we fix it as part of normal care.',
        ],
      },
      {
        heading: 'Report a barrier',
        paragraphs: [
          `If any part of this site is hard to use, tell us on WhatsApp at ${WHATSAPP_DISPLAY} with the page and the problem. Accessibility reports are treated as defects, not complaints.`,
        ],
        links: [bookMeeting],
      },
    ],
  },

  sitemap: {
    slug: 'sitemap',
    path: '/sitemap',
    eyebrow: 'Sitemap',
    title: 'Every page, in one place.',
    intro: 'The full map of the Shafol website. If you came here looking for something specific, it is listed below.',
    blocks: [
      {
        heading: 'Main pages',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Work', href: '/work' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Ventures', href: '/ventures' },
          { label: 'About', href: '/about' },
        ],
      },
      {
        heading: 'Help and contact',
        links: [
          { label: 'FAQ', href: '/faq' },
          { label: 'Contact', href: '/contact' },
          { label: `WhatsApp ${WHATSAPP_DISPLAY}`, href: WHATSAPP_HREF, external: true },
        ],
      },
      {
        heading: 'Policies',
        links: [
          { label: 'Privacy', href: '/privacy' },
          { label: 'Terms', href: '/terms' },
          { label: 'Accessibility', href: '/accessibility' },
          { label: 'Sitemap', href: '/sitemap' },
        ],
      },
    ],
  },

  '404': {
    slug: '404',
    path: '/404',
    eyebrow: '404',
    title: 'This page is not here.',
    intro:
      'The link may be old, or the page may have moved. The business itself is very much here, and the pages below cover everything Shafol offers.',
    blocks: [
      {
        heading: 'Where to go instead',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Work', href: '/work' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Contact', href: '/contact' },
        ],
      },
      {
        heading: 'Looking for a price?',
        paragraphs: [
          'Packages are Tk 9,999, Tk 14,999 and Tk 24,999, with monthly care at Tk 2,999, Tk 5,999 and Tk 9,999. Payment is 50 percent before and 50 percent after.',
        ],
        links: [seePricing],
      },
    ],
    cta: {
      heading: 'Or just ask.',
      text: `WhatsApp ${WHATSAPP_DISPLAY} and say what you were looking for.`,
      primary: bookMeeting,
      secondary: { label: 'Go home', href: '/' },
    },
  },
};

export const INNER_PAGE_LIST: InnerPageData[] = Object.values(INNER_PAGES);

function InnerLink({ link, className }: { link: InnerPageLink; className: string }) {
  return (
    <a
      className={className}
      href={link.href}
      {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {link.label}
    </a>
  );
}

export function InnerPageContent({ page }: { page: InnerPageData }) {
  return (
    <main className={`ub-inner ub-inner-${page.slug}`}>
      <section className="ub-inner-hero">
        <h1 className="ub-inner-title">{page.title}</h1>
        <p className="ub-inner-intro">{page.intro}</p>
      </section>

      <div className="ub-inner-blocks">
        {page.blocks.map((block, index) => (
          <section className="ub-inner-block" key={`${page.slug}-block-${index}`}>
            {block.heading ? <h2 className="ub-inner-heading">{block.heading}</h2> : null}
            {block.paragraphs?.map((paragraph, pIndex) => (
              <p className="ub-inner-paragraph" key={`${page.slug}-p-${index}-${pIndex}`}>
                {paragraph}
              </p>
            ))}
            {block.list ? (
              <ul className="ub-inner-list">
                {block.list.map((item) => (
                  <li className="ub-inner-list-item" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            {block.links ? (
              <p className="ub-inner-links">
                {block.links.map((link) => (
                  <InnerLink className="ub-inner-link" key={`${link.href}-${link.label}`} link={link} />
                ))}
              </p>
            ) : null}
          </section>
        ))}
      </div>

      {page.cta ? (
        <section className="ub-inner-cta">
          <h2 className="ub-inner-heading">{page.cta.heading}</h2>
          <p className="ub-inner-cta-text">{page.cta.text}</p>
          <p className="ub-inner-cta-actions">
            <InnerLink className="ub-inner-button ub-inner-button-primary" link={page.cta.primary} />
            {page.cta.secondary ? (
              <InnerLink className="ub-inner-button ub-inner-button-ghost" link={page.cta.secondary} />
            ) : null}
          </p>
        </section>
      ) : null}
    </main>
  );
}

export function ServicesContent() {
  return <InnerPageContent page={INNER_PAGES.services} />;
}

export function WorkContent() {
  return <InnerPageContent page={INNER_PAGES.work} />;
}

export function PricingContent() {
  return <InnerPageContent page={INNER_PAGES.pricing} />;
}

export function VenturesContent() {
  return <InnerPageContent page={INNER_PAGES.ventures} />;
}

export function AboutContent() {
  return <InnerPageContent page={INNER_PAGES.about} />;
}

export function FaqContent() {
  return <InnerPageContent page={INNER_PAGES.faq} />;
}

export function ContactContent() {
  return <InnerPageContent page={INNER_PAGES.contact} />;
}

export function PrivacyContent() {
  return <InnerPageContent page={INNER_PAGES.privacy} />;
}

export function TermsContent() {
  return <InnerPageContent page={INNER_PAGES.terms} />;
}

export function AccessibilityContent() {
  return <InnerPageContent page={INNER_PAGES.accessibility} />;
}

export function SitemapContent() {
  return <InnerPageContent page={INNER_PAGES.sitemap} />;
}

export function NotFoundContent() {
  return <InnerPageContent page={INNER_PAGES['404']} />;
}

export const INNER_PAGE_COMPONENTS: Record<InnerPageSlug, () => JSX.Element> = {
  services: ServicesContent,
  work: WorkContent,
  pricing: PricingContent,
  ventures: VenturesContent,
  about: AboutContent,
  faq: FaqContent,
  contact: ContactContent,
  privacy: PrivacyContent,
  terms: TermsContent,
  accessibility: AccessibilityContent,
  sitemap: SitemapContent,
  '404': NotFoundContent,
};

export default InnerPageContent;
