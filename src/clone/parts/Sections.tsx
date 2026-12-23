export type SectionPreview = {
  title: string;
  lines: readonly string[];
  image: string;
  imageAlt: string;
};

export type SectionData = {
  id: string;
  number: string;
  label: string;
  heading: string;
  line: string;
  bullets: readonly [string, string, string];
  cta: {
    label: string;
    href: string;
  };
  preview: SectionPreview;
};

export const SECTIONS: readonly SectionData[] = [
  {
    id: "website",
    number: "01",
    label: "Website",
    heading: "A website that answers before you pick up the phone.",
    line: "Your services, prices, hours and location in one clear place, open all day.",
    bullets: [
      "Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999, with 50% before work and 50% after launch.",
      "Domain and hosting stay in your name, so the website belongs to your business.",
      "Proof, stated plainly: 2 community builds live, 27 labelled demos, 0 commercial clients yet.",
    ],
    cta: { label: "Book a meeting", href: "/contact" },
    preview: {
      title: "Website preview",
      lines: ["Services and prices, clearly listed", "Call and WhatsApp buttons in reach", "Demo image, not a client result"],
      image: "/v10/assets/services-build.webp",
      imageAlt: "Preview of a business website being built",
    },
  },
  {
    id: "facebook-page",
    number: "02",
    label: "Facebook Page",
    heading: "A Page that looks like a real business, not a blank profile.",
    line: "Cover, profile, about details and pinned information set up so a visitor trusts you fast.",
    bullets: [
      "Name, category, hours, address and contact details checked and made consistent.",
      "A clear first post that says what you sell, where you are and how to order.",
      "Linked to your website and WhatsApp, so one tap moves a visitor to a conversation.",
    ],
    cta: { label: "See services", href: "/services" },
    preview: {
      title: "Facebook Page preview",
      lines: ["Cover and profile in one identity", "Hours, address and call button visible", "First post pinned for new visitors"],
      image: "/v10/assets/hero-shopfront.webp",
      imageAlt: "A Bangladeshi shopfront ready for its Facebook Page photo",
    },
  },
  {
    id: "google-profile",
    number: "03",
    label: "Google profile",
    heading: "Found on Google Maps when someone nearby is ready to buy.",
    line: "Your Google Business Profile completed properly, with the details customers check first.",
    bullets: [
      "Correct name, category, address, hours and phone number, matching your other profiles.",
      "Photos and services added so the listing looks active and complete.",
      "No ranking or sales guarantee. We set it up correctly and say so, nothing more.",
    ],
    cta: { label: "Book a meeting", href: "/contact" },
    preview: {
      title: "Google profile preview",
      lines: ["Name, hours and phone, consistent everywhere", "Photos that show the real place", "Directions and call buttons ready"],
      image: "/v10/assets/contact-street.webp",
      imageAlt: "A street in Bangladesh where a local business can be found on Google Maps",
    },
  },
  {
    id: "linkedin",
    number: "04",
    label: "LinkedIn",
    heading: "A LinkedIn presence that holds up when a partner checks you.",
    line: "Company page and founder profile written plainly, so serious people can verify who you are.",
    bullets: [
      "Company page with a clear description of what the business does and who it serves.",
      "Founder profile aligned with the business, without inflated titles or claims.",
      "Website and contact links in place, so a profile view can become a meeting.",
    ],
    cta: { label: "See services", href: "/services" },
    preview: {
      title: "LinkedIn preview",
      lines: ["Company page, plainly described", "Founder profile that matches the business", "Demo image, not a client result"],
      image: "/demo-novamind.jpg",
      imageAlt: "Demo company profile preview, labelled as a demo",
    },
  },
  {
    id: "content",
    number: "05",
    label: "Content",
    heading: "Content that shows the work, week after week.",
    line: "Posts planned around your real products and services, not copied captions.",
    bullets: [
      "A simple monthly plan built from what you actually sell and what customers ask.",
      "Posters and captions in one recognisable style, so your Page looks like one brand.",
      "Every claim kept honest. No invented results, no borrowed testimonials.",
    ],
    cta: { label: "See the work", href: "/work" },
    preview: {
      title: "Content preview",
      lines: ["One clear message per post", "Product shown large and sharp", "Caption that ends with a next step"],
      image: "/v10/assets/hero-plate.webp",
      imageAlt: "A plated dish photographed for a business content post",
    },
  },
  {
    id: "whatsapp-sales",
    number: "06",
    label: "WhatsApp sales",
    heading: "From seeing your post to placing an order, in one tap.",
    line: "WhatsApp ordering set up so customers can ask, confirm and buy without friction.",
    bullets: [
      "WhatsApp buttons on your website and Page, opening a chat with a ready first message.",
      "Catalogue, prices and delivery details prepared so replies stay fast and consistent.",
      "Order details collected in the chat, in a format you can act on at once.",
    ],
    cta: { label: "Book a meeting", href: "/contact" },
    preview: {
      title: "WhatsApp sales preview",
      lines: ["Tap to chat from any post", "Price and delivery answered fast", "Demo image, not a client result"],
      image: "/demo-kacchi-dine.jpg",
      imageAlt: "Demo restaurant preview for WhatsApp ordering, labelled as a demo",
    },
  },
  {
    id: "ventures-partner",
    number: "07",
    label: "Ventures partner",
    heading: "For new startups, we build alongside you as a partner.",
    line: "Shafol Ventures helps partner startups build online end to end, for a written share.",
    bullets: [
      "A 10% to 15% share for Shafol, agreed in writing before work begins.",
      "Partner founders keep control of their business and its daily operations.",
      "One partner business so far, and its agreement is not signed yet. We state that openly.",
    ],
    cta: { label: "Explore Ventures", href: "/ventures" },
    preview: {
      title: "Ventures partner preview",
      lines: ["Built together, step by step", "Share and roles in writing first", "Founders keep control of operations"],
      image: "/v10/assets/ventures-workshop.webp",
      imageAlt: "A workshop table where a partner startup is being planned",
    },
  },
  {
    id: "monthly-care",
    number: "08",
    label: "Monthly care",
    heading: "After launch, someone keeps it current.",
    line: "Monthly care keeps your website, profiles and content updated, on a written list.",
    bullets: [
      "Care plans at Tk 2,999, Tk 5,999 or Tk 9,999 a month, chosen to fit your pace.",
      "Each month follows a written list, so you know what was done and what comes next.",
      "Care is optional. Without it your website still runs, and updates are yours to handle.",
    ],
    cta: { label: "See pricing", href: "/pricing" },
    preview: {
      title: "Monthly care preview",
      lines: ["Tk 2,999, Tk 5,999 or Tk 9,999 a month", "Written list for every month", "Updates handled, nothing left stale"],
      image: "/v10/assets/pricing-plan.webp",
      imageAlt: "A pricing plan sheet for monthly care",
    },
  },
];

export function NumberedSection({
  section,
  flip = false,
}: {
  section: SectionData;
  flip?: boolean;
}) {
  const headingId = `ub-section-${section.id}-heading`;

  return (
    <section
      className={flip ? "ub-section ub-section-flip" : "ub-section"}
      id={section.id}
      aria-labelledby={headingId}
    >
      <div className="ub-section-inner">
        <header className="ub-section-head">
          <p className="ub-section-eyebrow">
            <span className="ub-section-number">{section.number}</span>
            <span className="ub-section-label">{section.label}</span>
          </p>
          <h2 className="ub-section-heading" id={headingId}>
            {section.heading}
          </h2>
          <p className="ub-section-line">{section.line}</p>
        </header>

        <div className="ub-section-body">
          <div className="ub-section-copy">
            <ul className="ub-section-bullets">
              {section.bullets.map((bullet) => (
                <li className="ub-section-bullet" key={bullet}>
                  {bullet}
                </li>
              ))}
            </ul>
            <a className="ub-section-cta" href={section.cta.href}>
              {section.cta.label}
              <span className="ub-section-cta-arrow" aria-hidden="true">
                {" ->"}
              </span>
            </a>
          </div>

          <figure className="ub-preview-card">
            <div className="ub-preview-media">
              <img
                className="ub-preview-image"
                src={section.preview.image}
                alt={section.preview.imageAlt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="ub-preview-caption">
              <p className="ub-preview-title">{section.preview.title}</p>
              <ul className="ub-preview-lines">
                {section.preview.lines.map((previewLine) => (
                  <li className="ub-preview-line" key={previewLine}>
                    {previewLine}
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
