const stats = [
  { value: "2", label: "community builds live", href: "/work" },
  { value: "27", label: "labelled demos", href: "/work" },
  { value: "0", label: "commercial clients yet", href: "/about" },
  { value: "Tk 9,999", label: "packages from", href: "/pricing" },
  { value: "50/50", label: "before and after", href: "/pricing" },
  { value: "8", label: "services, one system", href: "/services" },
];

export default function Hero() {
  return (
    <>
      <section className="ub-hero" aria-labelledby="ub-hero-title">
        <div className="ub-hero-media" aria-hidden="true">
          <video
            className="ub-hero-photo"
            src="/hero-video.mp4"
            poster="/hero-video-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="ub-hero-overlay" />
        </div>

        <div className="ub-hero-inner">
                    <h1 className="ub-hero-title" id="ub-hero-title">
            We build your business online.
          </h1>
          <p className="ub-hero-tagline" lang="bn">
            তুমি সফল হলে, সফল হবে বাংলাদেশ
          </p>
          <p className="ub-hero-sub">
            Website, Facebook, Google, LinkedIn and content, built as one
            system.
          </p>

          <div className="ub-hero-actions">
            <a
              className="ub-hero-cta"
              href="https://wa.me/8801521749687"
              target="_blank"
              rel="noreferrer"
            >
              Book a meeting
            </a>
            <p className="ub-hero-price">
              From <strong>Tk 9,999</strong>
              <span className="ub-hero-price-terms">
                {" "}
                · 50% before, 50% after
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="ub-stats" aria-label="Shafol in numbers">
        <ul className="ub-stats-list">
          {stats.map((stat) => (
            <li className="ub-stats-item" key={`${stat.value}-${stat.label}`}><a className="ub-stat-link" href={stat.href}><strong className="ub-stats-value">{stat.value}</strong><span className="ub-stats-label">{stat.label}</span></a></li>
          ))}
        </ul>
      </section>
    </>
  );
}
