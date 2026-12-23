const NAV = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Ventures", href: "#ventures" },
  { label: "About", href: "#about" },
  { label: "Questions", href: "#questions" },
  { label: "Contact", href: "#contact" },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
];

export default function Footer() {
  return (
    <footer className="ub-foot">
      <div className="ub-foot-inner">
        <div className="ub-foot-top">
          <div className="ub-foot-brand">
            <a className="ub-brand ub-brand-foot" href="#top" aria-label="Shafol, home">
              <img
                className="ub-brand-mark"
                src="/v10/assets/logo-mark.png"
                alt=""
                width={40}
                height={40}
              />
              <span className="ub-brand-word">
                SHAFOL<span className="ub-brand-dot">.</span>
              </span>
            </a>
            <p className="ub-foot-tag" lang="bn">
              তুমি সফল হলে, সফল হবে বাংলাদেশ
            </p>
            <p className="ub-foot-line">
              Your Digital Business Solution. We build other businesses end to
              end online, from first page to first customer.
            </p>
            <a
              className="ub-cta ub-cta-foot"
              href="https://wa.me/8801521749687"
              target="_blank"
              rel="noreferrer"
            >
              Book a meeting
            </a>
          </div>

          <nav className="ub-foot-nav" aria-label="Footer">
            <h2 className="ub-foot-heading">Explore</h2>
            <ul className="ub-foot-list">
              {NAV.map((item) => (
                <li key={item.href} className="ub-foot-item">
                  <a className="ub-foot-link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ub-foot-pricing">
            <h2 className="ub-foot-heading">Pricing</h2>
            <p className="ub-foot-price">
              Packages from <strong>Tk 9,999</strong>
            </p>
            <ul className="ub-foot-list">
              <li className="ub-foot-item">Essential Tk 9,999</li>
              <li className="ub-foot-item">Professional Tk 14,999</li>
              <li className="ub-foot-item">Custom Tk 24,999</li>
            </ul>
            <p className="ub-foot-note">50% before, 50% after delivery.</p>
            <a className="ub-foot-link ub-foot-link-accent" href="#pricing">
              See pricing
            </a>
          </div>
        </div>

        <div className="ub-foot-bottom">
          <p className="ub-foot-copy">
            © {new Date().getFullYear()} Shafol. Tangail, Bangladesh.
          </p>
          <nav className="ub-foot-legal" aria-label="Legal">
            <ul className="ub-foot-legal-list">
              {LEGAL.map((item) => (
                <li key={item.href} className="ub-foot-legal-item">
                  <a className="ub-foot-legal-link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
