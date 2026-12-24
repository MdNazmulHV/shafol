import { useEffect, useState } from 'react';

const NAV = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Ventures", href: "/ventures" },
  { label: "About", href: "/about" },
  { label: "Questions", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [path, setPath] = useState('');
  useEffect(() => {
    setPath(window.location.pathname.replace(/\/$/, '') || '/');
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={scrolled ? 'ub-head ub-head-scrolled' : 'ub-head'}>
      <div className="ub-head-inner">
        <a className="ub-brand" href="/" aria-label="Shafol, home">
          <img
            className="ub-brand-mark"
            src="/v10/assets/logo-mark.png"
            alt=""
            width={36}
            height={36}
          />
          <span className="ub-brand-word">
            SHAFOL<span className="ub-brand-dot">.</span>
          </span>
        </a>

        <nav className="ub-nav" aria-label="Primary">
          <ul className="ub-nav-list">
            {NAV.map((item) => (
              <li key={item.href} className="ub-nav-item">
                <a className={path === item.href ? 'ub-nav-link ub-nav-active' : 'ub-nav-link'} href={item.href} aria-current={path === item.href ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="ub-cta"
          href="https://wa.me/8801521749687"
          target="_blank"
          rel="noreferrer"
        >
          Book a meeting
        </a>

        <details className="ub-menu">
          <summary className="ub-menu-btn" aria-label="Open menu">
            <span className="ub-menu-bars" aria-hidden="true">
              <span className="ub-menu-bar" />
              <span className="ub-menu-bar" />
            </span>
            Menu
          </summary>
          <nav className="ub-menu-panel" aria-label="Mobile">
            <ul className="ub-menu-list">
              {NAV.map((item) => (
                <li key={item.href} className="ub-menu-item">
                  <a className={path === item.href ? 'ub-menu-link ub-nav-active' : 'ub-menu-link'} href={item.href} aria-current={path === item.href ? 'page' : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="ub-cta ub-cta-menu"
              href="https://wa.me/8801521749687"
              target="_blank"
              rel="noreferrer"
            >
              Book a meeting
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
