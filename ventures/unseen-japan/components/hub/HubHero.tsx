import React from 'react';
import type { Crumb } from '@/src/lib/hub';
import Breadcrumbs from './Breadcrumbs';

/** Dark page head in the Knowledge Map page style. */
export default function HubHero({
  eyebrow,
  title,
  sub,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <header className="km-page-head">
      <div className="wrap">
        <Breadcrumbs crumbs={crumbs} onDark />
        <p className="eyebrow" style={{ color: '#ffd9a0', marginTop: 18 }}>
          {eyebrow}
        </p>
        <h1>{title}</h1>
        {sub ? <p className="hub-hero-sub">{sub}</p> : null}
        {children}
      </div>
    </header>
  );
}
