import React from 'react';
import type { KnowledgePlace } from '@/src/data/knowledge-shared';
import { placeUrl } from '@/src/lib/hub';

export interface PlaceGroup {
  title: string;
  href?: string;
  places: KnowledgePlace[];
}

/**
 * Compact grouped index linking every place in a collection — the full
 * grid would be hundreds of cards on region/category pages, but every
 * place stays one click away (and crawlable) from here.
 */
export default function PlaceLinkIndex({ groups }: { groups: PlaceGroup[] }) {
  const visible = groups.filter((g) => g.places.length > 0);
  if (visible.length === 0) return null;
  return (
    <div className="hub-link-index">
      {visible.map((group) => (
        <div className="panel hub-link-group" key={group.title}>
          <h3>
            {group.href ? (
              <a className="hub-inline-link" href={group.href}>{group.title}</a>
            ) : (
              group.title
            )}{' '}
            <span className="muted small">({group.places.length})</span>
          </h3>
          <ul>
            {[...group.places]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((place) => (
                <li key={place.id}>
                  <a href={placeUrl(place)}>{place.name}</a>
                  <span className="muted small"> {place.japanese}</span>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
