'use client';
import React, { useEffect, useState } from 'react';
import type { KnowledgeSummary } from '@/src/data/knowledge-shared';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const PLAN_KEY = 'uj-knowledge-plan';
export const SAVED_KEY = 'uj-saved-places';

export interface SavedPlace {
  id: string;
  name: string;
  japanese?: string;
  prefecture: string;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* private mode: state still updates on screen */ }
}

export function readPlan(): KnowledgeSummary[] {
  const saved = readJson<unknown>(PLAN_KEY, []);
  return Array.isArray(saved)
    ? saved.filter((p): p is KnowledgeSummary =>
      Boolean(p && typeof p === 'object'
        && (p as KnowledgeSummary).id && (p as KnowledgeSummary).name))
    : [];
}

/** Adds/removes a place in the same plan the Knowledge Map builds. */
export function AddToItineraryButton({ summary }: { summary: KnowledgeSummary }) {
  const [inPlan, setInPlan] = useState(false);
  useEffect(() => {
    setInPlan(readPlan().some((p) => p.id === summary.id));
  }, [summary.id]);

  const toggle = () => {
    const plan = readPlan();
    const next = plan.some((p) => p.id === summary.id)
      ? plan.filter((p) => p.id !== summary.id)
      : [...plan, summary];
    writeJson(PLAN_KEY, next);
    setInPlan(next.some((p) => p.id === summary.id));
  };

  return (
    <span className="hub-action-wrap">
      <button
        type="button"
        className={`btn btn-sm${inPlan ? ' btn-ghost' : ''}`}
        onClick={toggle}
        aria-pressed={inPlan}
      >
        {inPlan ? '✓ In your itinerary' : '+ Add to itinerary'}
      </button>
      {inPlan ? (
        <a className="hub-action-link" href={`${BASE}/knowledge-map`}>
          View plan on the Knowledge Map →
        </a>
      ) : null}
    </span>
  );
}

/** Adds every stop of a ready itinerary to the Knowledge Map plan. */
export function AddAllToItineraryButton({
  summaries,
}: {
  summaries: KnowledgeSummary[];
}) {
  const [added, setAdded] = useState<number | null>(null);
  const addAll = () => {
    const plan = readPlan();
    const seen = new Set(plan.map((p) => p.id));
    const fresh = summaries.filter((s) => !seen.has(s.id));
    writeJson(PLAN_KEY, [...plan, ...fresh]);
    setAdded(fresh.length);
  };
  return (
    <span className="hub-action-wrap">
      <button type="button" className="btn btn-sm" onClick={addAll}>
        + Add all {summaries.length} stops to my itinerary
      </button>
      {added !== null ? (
        <a className="hub-action-link" href={`${BASE}/knowledge-map`}>
          {added === 0
            ? 'Already in your plan — view it on the Knowledge Map →'
            : `Added ${added} ${added === 1 ? 'stop' : 'stops'} — view your plan →`}
        </a>
      ) : null}
    </span>
  );
}

/**
 * Saves the place on this device and marks its prefecture visited through
 * /api/visited (which is prefecture-level). Un-saving never un-marks a
 * prefecture, since other saved places may sit in it.
 */
export function SaveVisitedButton({
  placeId,
  placeName,
  japanese,
  prefecture,
}: {
  placeId: string;
  placeName: string;
  japanese?: string;
  prefecture: string;
}) {
  const [saved, setSaved] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    const list = readJson<SavedPlace[]>(SAVED_KEY, []);
    setSaved(Array.isArray(list) && list.some((p) => p.id === placeId));
  }, [placeId]);

  const toggle = async () => {
    const list = readJson<SavedPlace[]>(SAVED_KEY, []);
    const safe = Array.isArray(list) ? list : [];
    if (safe.some((p) => p.id === placeId)) {
      writeJson(SAVED_KEY, safe.filter((p) => p.id !== placeId));
      setSaved(false);
      setNote('Removed from your saved places.');
      return;
    }
    writeJson(SAVED_KEY, [...safe, { id: placeId, name: placeName, japanese, prefecture }]);
    setSaved(true);
    if (prefecture === 'Nationwide') {
      setNote('Saved on this device. See it any time on your Saved page.');
      return;
    }
    try {
      // Visited prefectures are stored as ids ("kyoto"), matching the
      // travel map; the API also normalizes names, but send ids.
      const prefectureId = prefecture.trim().toLowerCase().replace(/[^a-z]+/g, '-');
      const getRes = await fetch(`${BASE}/api/visited`);
      const current = getRes.ok
        ? ((await getRes.json()) as { prefectures?: string[] }).prefectures ?? []
        : [];
      if (!current.includes(prefectureId)) {
        const postRes = await fetch(`${BASE}/api/visited`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prefectures: [...current, prefectureId] }),
        });
        if (!postRes.ok) throw new Error('visited save failed');
      }
      setNote(`Saved — ${prefecture} marked as visited.`);
    } catch {
      setNote('Saved on this device. The visited mark could not sync just now.');
    }
  };

  return (
    <span className="hub-action-wrap">
      <button
        type="button"
        className="btn btn-sm btn-light"
        onClick={toggle}
        aria-pressed={saved}
      >
        {saved ? '★ Saved' : '☆ Save & mark visited'}
      </button>
      {note ? <span className="hub-action-note" role="status">{note}</span> : null}
    </span>
  );
}
