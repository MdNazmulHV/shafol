import React from 'react';
import type { KnowledgePlace } from '@/src/data/knowledge-shared';
import type { NearbyPlace } from '@/src/lib/hub';
import PlaceCard from './PlaceCard';

export default function PlaceGrid({
  places,
  columns = 3,
}: {
  places: Array<KnowledgePlace | NearbyPlace>;
  columns?: 3 | 4;
}) {
  if (places.length === 0) return null;
  return (
    <div className={`grid grid-${columns}`}>
      {places.map((item) =>
        'place' in item ? (
          <PlaceCard key={item.place.id} place={item.place} km={item.km} />
        ) : (
          <PlaceCard key={item.id} place={item} />
        ),
      )}
    </div>
  );
}
