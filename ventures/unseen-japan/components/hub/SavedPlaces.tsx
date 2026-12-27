'use client';
import React, { useEffect, useState } from 'react';
import type { KnowledgeSummary } from '@/src/data/knowledge-shared';
import { PLAN_KEY, SAVED_KEY, readPlan, type SavedPlace } from './PlaceActions';
import SiteImage from '@/components/SiteImage';
import { useImagesByKeys } from '@/components/images-client';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

function readSaved(): SavedPlace[] {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]') as unknown;
    return Array.isArray(raw)
      ? raw.filter((p): p is SavedPlace =>
        Boolean(p && typeof p === 'object'
          && (p as SavedPlace).id && (p as SavedPlace).name))
      : [];
  } catch {
    return [];
  }
}

export default function SavedPlaces() {
  const [saved, setSaved] = useState<SavedPlace[]>([]);
  const [plan, setPlan] = useState<KnowledgeSummary[]>([]);
  const [visited, setVisited] = useState<string[] | null>(null);
  const [visitedError, setVisitedError] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSaved(readSaved());
    setPlan(readPlan());
    setReady(true);
    fetch(`${BASE}/api/visited`)
      .then(async (res) => {
        if (!res.ok) throw new Error('visited load failed');
        const data = (await res.json()) as { prefectures?: string[] };
        // Ids ("kyoto") are canonical; normalize any legacy names too.
        const ids = (Array.isArray(data.prefectures) ? data.prefectures : [])
          .map((v) => v.trim().toLowerCase().replace(/[^a-z]+/g, '-').replace(/-(prefecture|ken|fu|to|do)$/, ''))
          .filter(Boolean);
        setVisited(Array.from(new Set(ids)));
      })
      .catch(() => setVisitedError(true));
  }, []);

  const removeSaved = (id: string) => {
    const next = saved.filter((p) => p.id !== id);
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const removeFromPlan = (id: string) => {
    const next = plan.filter((p) => p.id !== id);
    setPlan(next);
    try { localStorage.setItem(PLAN_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const planHours = plan.reduce((n, p) => n + (p.timeHours ?? 0), 0);
  const images = useImagesByKeys(
    [...saved.map((p) => p.id), ...plan.map((p) => p.id)]
      .filter((id, i, all) => all.indexOf(id) === i)
      .map((id) => `place:${id}`),
  );
  const thumb = (id: string, name: string) => {
    const image = images[`place:${id}`];
    return image ? (
      <SiteImage
        image={image}
        alt={name}
        ratio="4-3"
        className="thumb-img saved-thumb"
      />
    ) : null;
  };

  if (!ready) return <p className="muted">Loading your saved Japan…</p>;

  return (
    <div className="hub-saved">
      <section aria-labelledby="saved-places">
        <h2 id="saved-places">Saved places ({saved.length})</h2>
        {saved.length === 0 ? (
          <div className="empty">
            Nothing saved yet. Open any place page and tap
            {' '}<b>☆ Save &amp; mark visited</b> — or start from the{' '}
            <a className="hub-inline-link" href={`${BASE}/hub`}>Knowledge Hub</a>.
          </div>
        ) : (
          <ul className="hub-saved-list">
            {saved.map((place) => (
              <li key={place.id}>
                {thumb(place.id, place.name)}
                <span style={{ flex: 1, minWidth: 0 }}>
                  <a className="hub-inline-link" href={`${BASE}/places/${place.id}`}>
                    {place.name}
                  </a>
                  <span className="muted small">
                    {place.japanese ? ` ${place.japanese}` : ''} · {place.prefecture}
                  </span>
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => removeSaved(place.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="saved-plan">
        <h2 id="saved-plan">Your itinerary ({plan.length} stops)</h2>
        {plan.length === 0 ? (
          <div className="empty">
            Your itinerary is empty. Add places from any place page, take a
            ready-made route from{' '}
            <a className="hub-inline-link" href={`${BASE}/itineraries`}>Itineraries</a>,
            or build one on the{' '}
            <a className="hub-inline-link" href={`${BASE}/knowledge-map`}>Knowledge Map</a>.
          </div>
        ) : (
          <>
            <ol className="hub-saved-list hub-saved-plan">
              {plan.map((place, i) => (
                <li key={place.id}>
                  {thumb(place.id, place.name)}
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b>{i + 1}.</b>{' '}
                    <a className="hub-inline-link" href={`${BASE}/places/${place.id}`}>
                      {place.name}
                    </a>
                    <span className="muted small">
                      {' '}· {place.prefecture} · {place.timeNeeded} · {place.stationHub}
                    </span>
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => removeFromPlan(place.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ol>
            <p className="muted" style={{ marginTop: 12 }}>
              Total estimated time: ~{Math.round(planHours * 10) / 10} hours
              {' '}({Math.max(1, Math.ceil(planHours / 8))} sightseeing days).
              Reorder, copy or save it as a trip on the{' '}
              <a className="hub-inline-link" href={`${BASE}/knowledge-map`}>
                Knowledge Map
              </a>.
            </p>
          </>
        )}
      </section>

      <section aria-labelledby="saved-visited">
        <h2 id="saved-visited">
          Visited prefectures{visited ? ` (${visited.length} / 47)` : ''}
        </h2>
        {visitedError ? (
          <div className="empty" role="alert">
            Could not load your visited prefectures — that does not mean none
            are marked. Reload the page to try again.
          </div>
        ) : visited === null ? (
          <p className="muted">Loading visited prefectures…</p>
        ) : visited.length === 0 ? (
          <div className="empty">
            No prefectures marked visited yet. Saving a place marks its
            prefecture, and the home travel map keeps the full stamp collection.
          </div>
        ) : (
          <>
            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill"
                style={{ width: `${Math.round((visited.length / 47) * 100)}%` }}
              />
            </div>
            <div className="chip-row" style={{ marginTop: 16 }}>
              {visited.map((prefectureId) => (
                <a
                  key={prefectureId}
                  className="chip on"
                  href={`${BASE}/prefectures/${prefectureId}`}
                >
                  ✓ {prefectureId.charAt(0).toUpperCase() + prefectureId.slice(1)}
                </a>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
