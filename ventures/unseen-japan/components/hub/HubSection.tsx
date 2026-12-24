import React from 'react';

/** Server-rendered twin of the home page SectionHead (same classes). */
export default function HubSection({
  no,
  eyebrow,
  title,
  sub,
  id,
  alt = false,
  children,
}: {
  no: string;
  eyebrow: string;
  title: string;
  sub?: string;
  id?: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`section${alt ? ' section-alt' : ''}`} id={id}>
      <div className="wrap">
        <div className="section-head">
          <div className="section-no" aria-hidden="true">{no}</div>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            {sub ? <p className="section-sub">{sub}</p> : null}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
