import React from 'react';
import { CATEGORY_COLORS, type KnowledgePlace } from '@/src/data/knowledge-shared';
import {
  categoryCountsFor, categoryUrl, collectionStats, festivalHighlights,
  foodHighlights, hiddenPicks, knowledgeMapUrl, plannerUrl, seasonCountsFor,
  seasonLabel, seasonUrl, topPlaces,
} from '@/src/lib/hub';
import HubSection from './HubSection';
import PlaceGrid from './PlaceGrid';
import PlaceLinkIndex, { type PlaceGroup } from './PlaceLinkIndex';
import StatBand from './StatBand';

/**
 * Shared body for region / prefecture / category / season / station pages:
 * stats, category + season counts, top places, hidden picks, food and
 * festival highlights, then a grouped index linking every place.
 */
export default function CollectionBody({
  places,
  scopeLabel,
  allGroups,
  hideFood = false,
  hideFestival = false,
  children,
}: {
  places: KnowledgePlace[];
  /** e.g. "in Kansai", "in Kyoto", "for food lovers" */
  scopeLabel: string;
  allGroups: PlaceGroup[];
  hideFood?: boolean;
  hideFestival?: boolean;
  children?: React.ReactNode;
}) {
  const stats = collectionStats(places);
  const categories = categoryCountsFor(places);
  const seasons = seasonCountsFor(places);
  const top = topPlaces(places, 6);
  const topIds = new Set(top.map((p) => p.id));
  const hidden = hiddenPicks(places, 6, { excludeIds: topIds });
  const food = hideFood ? [] : foodHighlights(places, 6, { excludeIds: topIds });
  const festivals = hideFestival ? [] : festivalHighlights(places, 6, { excludeIds: topIds });

  return (
    <>
      <section className="section hub-stats-section">
        <div className="wrap">
          <StatBand
            variant="cards"
            items={[
              { value: String(stats.total), label: 'Places' },
              { value: String(stats.prefectures), label: 'Prefectures' },
              { value: String(stats.stationHubs), label: 'Station hubs' },
              { value: String(stats.famous), label: 'Famous' },
              { value: String(stats.hidden), label: 'Hidden' },
              { value: String(stats.food), label: 'Food' },
              { value: String(stats.festival), label: 'Festivals' },
            ]}
          />
          <p className="eyebrow" style={{ margin: '26px 0 10px' }}>By category</p>
          <div className="chip-row">
            {categories.map(({ key, count }) => (
              <a key={key} className="chip" href={categoryUrl(key)}>
                <span
                  className="km-dot"
                  style={{
                    background: CATEGORY_COLORS[key as keyof typeof CATEGORY_COLORS]
                      ?? 'var(--indigo-soft)',
                  }}
                  aria-hidden="true"
                />
                {key} · {count}
              </a>
            ))}
          </div>
          <p className="eyebrow" style={{ margin: '22px 0 10px' }}>By season</p>
          <div className="chip-row">
            {seasons.map(({ key, count }) => (
              <a key={key} className="chip" href={seasonUrl(key)}>
                {seasonLabel(key)} · {count}
              </a>
            ))}
          </div>
        </div>
      </section>

      {children}

      <HubSection
        no="01"
        eyebrow="Start here"
        title={`Top places ${scopeLabel}`}
        sub="The essential stops first — open any place for its full story, hidden tip, nearest station and food nearby."
        alt
      >
        <PlaceGrid places={top} />
      </HubSection>

      {hidden.length > 0 ? (
        <HubSection
          no="02"
          eyebrow="Unseen Japan"
          title={`Hidden picks ${scopeLabel}`}
          sub="Quieter places most visitors miss — the detours that become the story of the trip."
        >
          <PlaceGrid places={hidden} />
        </HubSection>
      ) : null}

      {food.length > 0 ? (
        <HubSection
          no="03"
          eyebrow="Eat"
          title={`Food highlights ${scopeLabel}`}
          sub="Markets, food streets and regional specialities worth travelling for."
          alt
        >
          <PlaceGrid places={food} />
        </HubSection>
      ) : null}

      {festivals.length > 0 ? (
        <HubSection
          no="04"
          eyebrow="Matsuri"
          title={`Festival highlights ${scopeLabel}`}
          sub="Celebrations to plan around — check each place\u2019s best-season note for timing."
        >
          <PlaceGrid places={festivals} />
        </HubSection>
      ) : null}

      <HubSection
        no="05"
        eyebrow="Every place"
        title={`All ${stats.total} places ${scopeLabel}`}
        sub="The complete index, grouped for browsing. Every place links to its own story page."
        alt
      >
        <PlaceLinkIndex groups={allGroups} />
        <div className="panel hub-cta">
          <h3>See them on the map</h3>
          <p className="muted">
            Filter these places by category and season, tap a pin, and add
            stops to your itinerary on the Knowledge Map — or shape the
            whole trip in the planner.
          </p>
          <div className="hub-cta-actions">
            <a className="btn btn-sm" href={knowledgeMapUrl()}>Open the Knowledge Map</a>
            <a className="btn btn-sm btn-ghost" href={plannerUrl()}>Trip Planner</a>
          </div>
        </div>
      </HubSection>
    </>
  );
}
