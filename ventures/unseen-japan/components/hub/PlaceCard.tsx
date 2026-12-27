import React from 'react';
import { CATEGORY_COLORS, type KnowledgePlace } from '@/src/data/knowledge-shared';
import { formatKm, placeUrl, prefectureUrl, regionUrl } from '@/src/lib/hub';
import { placeImage } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';

/** Server-rendered place card in the Knowledge Map card style. */
export default function PlaceCard({
  place,
  km,
  badge,
}: {
  place: KnowledgePlace;
  km?: number;
  badge?: string;
}) {
  const primaryCategory = place.categories[0];
  return (
    <article className="card km-card hub-place-card">
      <a href={placeUrl(place)} aria-label={place.name} tabIndex={-1}>
        <SiteImage
          image={placeImage(place.id)}
          alt={place.name}
          fallbackLabel={place.japanese || place.name}
        />
      </a>
      <div className="km-card-main hub-card-main">
        <div className="km-card-top">
          {primaryCategory ? (
            <span className="tag">
              <span
                className="km-dot"
                style={{ background: CATEGORY_COLORS[primaryCategory] }}
                aria-hidden="true"
              />{' '}
              {primaryCategory}
            </span>
          ) : null}
          <span className="tag tag-indigo">{place.type}</span>
          {badge ? <span className="tag hub-badge">{badge}</span> : null}
          {typeof km === 'number' ? (
            <span className="tag hub-badge">{formatKm(km)} away</span>
          ) : null}
        </div>
        <h3 className="km-card-name">
          <a href={placeUrl(place)}>{place.name}</a>
        </h3>
        <p className="small muted">
          {place.japanese} ·{' '}
          {place.prefecture === 'Nationwide' ? (
            <a className="hub-inline-link" href={regionUrl(place.region)}>Nationwide</a>
          ) : (
            <>
              <a className="hub-inline-link" href={prefectureUrl(place.prefecture)}>
                {place.prefecture}
              </a>
              {' · '}
              <a className="hub-inline-link" href={regionUrl(place.region)}>
                {place.region}
              </a>
            </>
          )}
        </p>
        <p className="small km-card-why">{place.whyFamous}</p>
        <p className="meta-row">
          <span>🚉 {place.stationHub}</span>
          <span>🕐 {place.timeNeeded}</span>
          <span>🌸 {place.bestSeason}</span>
        </p>
      </div>
      <div className="km-card-actions">
        <a className="btn btn-sm btn-ghost" href={placeUrl(place)}>
          Read the story →
        </a>
      </div>
    </article>
  );
}
