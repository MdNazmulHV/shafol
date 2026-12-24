import React from 'react';
import type { Crumb } from '@/src/lib/hub';

export default function Breadcrumbs({
  crumbs,
  onDark = false,
}: {
  crumbs: Crumb[];
  onDark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className={`hub-crumbs${onDark ? ' hub-crumbs-dark' : ''}`}>
      <ol>
        {crumbs.map((crumb, i) => (
          <li key={`${crumb.label}-${i}`}>
            {crumb.href && i < crumbs.length - 1 ? (
              <a href={crumb.href}>{crumb.label}</a>
            ) : (
              <span aria-current={i === crumbs.length - 1 ? 'page' : undefined}>
                {crumb.label}
              </span>
            )}
            {i < crumbs.length - 1 ? <span aria-hidden="true"> › </span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
