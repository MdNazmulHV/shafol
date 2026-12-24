import React from 'react';

export interface StatItem {
  value: string;
  label: string;
}

/** Site stats band (dark) or the Knowledge Map stat cards (light). */
export default function StatBand({
  items,
  variant = 'band',
}: {
  items: StatItem[];
  variant?: 'band' | 'cards';
}) {
  if (variant === 'cards') {
    return (
      <div className="km-stats" role="list" aria-label="At a glance">
        {items.map((item) => (
          <div className="km-stat" role="listitem" key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <section className="stats-band" aria-label="At a glance">
      <div className="wrap">
        <div className="stats-grid">
          {items.map((item) => (
            <div key={item.label}>
              <div className="stat-num">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
