const stats = [
  { value: "2", label: "community builds" },
  { value: "27", label: "labelled demos" },
  { value: "0", label: "commercial clients" },
  { value: "Tk 9,999", label: "from" },
  { value: "50%", label: "before" },
  { value: "Tangail", label: "Bangladesh" },
];

export default function Hero() {
  return (
    <>
      <section className="ub-hero" aria-labelledby="ub-hero-title">
        <div className="ub-hero-media" aria-hidden="true">
          <img
            className="ub-hero-photo"
            src="/v10/assets/hero-plate.webp"
            alt=""
            fetchPriority="high"
          />
          <div className="ub-hero-overlay" />
        </div>

        <div className="ub-hero-inner">
          <p className="ub-hero-eyebrow">Shafol</p>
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
            <li className="ub-stats-item" key={`${stat.value}-${stat.label}`}>
              <strong className="ub-stats-value">{stat.value}</strong>
              <span className="ub-stats-label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
