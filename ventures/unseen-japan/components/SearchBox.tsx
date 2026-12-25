'use client';
import React, { useEffect, useRef, useState } from 'react';
import { BASE } from './shared';
import SiteImage from './SiteImage';
import type { SiteImage as SiteImageData } from '@/src/lib/images';

/**
 * Instant search over the Knowledge Hub.
 *
 * Client component: it never imports the knowledge dataset (that would ship
 * knowledge.json in the JS bundle) — it queries GET /api/places with a
 * debounce and shows a dropdown linking to /places/[id]. Submitting the
 * form (Enter) falls through to the server-rendered /search?q=… page, so
 * it also works as a plain GET form without JavaScript.
 */

interface SearchHit {
  id: string;
  image?: SiteImageData | null;
  name: string;
  japanese: string;
  prefecture: string;
  region: string;
  categories: string[];
  stationHub: string;
}

interface PlacesResponse {
  total: number;
  results: SearchHit[];
}

export default function SearchBox({
  initialQuery = '',
  placeholder = 'Search 919 places — a name, station, food, prefecture…',
  autoFocus = false,
}: {
  initialQuery?: string;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const [q, setQ] = useState(initialQuery);
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef<HTMLDivElement | null>(null);

  // Debounced instant search against the places API.
  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) {
      setHits([]);
      setTotal(0);
      setBusy(false);
      return;
    }
    setBusy(true);
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`${BASE}/api/places?q=${encodeURIComponent(term)}&limit=8`, {
        signal: controller.signal,
      })
        .then((res) => (res.ok ? (res.json() as Promise<PlacesResponse>) : null))
        .then((data) => {
          if (!data) return;
          setHits(data.results ?? []);
          setTotal(data.total ?? 0);
          setActive(-1);
          setOpen(true);
        })
        .catch(() => { /* aborted or offline — the GET form still works */ })
        .finally(() => setBusy(false));
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q]);

  // Close the dropdown on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'ArrowDown' && hits.length) {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(hits.length - 1, a + 1));
    } else if (e.key === 'ArrowUp' && hits.length) {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === 'Enter' && open && active >= 0 && hits[active]) {
      e.preventDefault();
      window.location.href = `${BASE}/places/${hits[active].id}`;
    }
  };

  const showDropdown = open && q.trim().length >= 2;

  return (
    <div ref={boxRef} style={{ position: 'relative', maxWidth: 720 }}>
      <form
        action={`${BASE}/search`}
        method="get"
        role="search"
        style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}
      >
        <input
          className="field"
          style={{ flex: '1 1 280px', borderRadius: 999, padding: '14px 22px', fontSize: '1.02rem' }}
          type="search"
          name="q"
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => { if (hits.length) setOpen(true); }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label="Search places"
          aria-expanded={showDropdown}
          aria-controls="searchbox-results"
          autoComplete="off"
        />
        <button className="btn" type="submit">{busy ? '…' : 'Search'}</button>
      </form>

      {showDropdown && (
        <div
          id="searchbox-results"
          role="listbox"
          aria-label="Matching places"
          style={{
            position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0, zIndex: 60,
            background: 'var(--card)', border: '1px solid var(--line)',
            borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)',
            overflow: 'hidden', color: 'var(--ink)', textAlign: 'left',
          }}
        >
          {hits.length === 0 ? (
            <p className="small muted" style={{ padding: '16px 20px' }}>
              {busy ? 'Searching…' : `No places match “${q.trim()}” — try a prefecture, station or food.`}
            </p>
          ) : (
            <>
              {hits.map((p, i) => (
                <a
                  key={p.id}
                  role="option"
                  aria-selected={i === active}
                  href={`${BASE}/places/${p.id}`}
                  onMouseEnter={() => setActive(i)}
                  style={{
                    display: 'flex', gap: 14, alignItems: 'center', padding: '12px 20px',
                    borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                    background: i === active ? 'var(--sakura-soft)' : 'transparent',
                  }}
                >
                  {p.image ? (
                    <SiteImage
                      image={p.image}
                      alt={p.name}
                      ratio="4-3"
                      className="thumb-img search-thumb"
                    />
                  ) : null}
                  <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <b className="km-card-name">{p.name}</b>
                    {p.categories[0] && <span className="tag">{p.categories[0]}</span>}
                    <span className="tag tag-indigo">{p.prefecture}</span>
                  </span>
                  <span className="small muted" style={{ display: 'block', marginTop: 2 }}>
                    {p.japanese ? `${p.japanese} · ` : ''}{p.region}
                    {p.stationHub ? ` · 🚉 ${p.stationHub}` : ''}
                  </span>
                  </span>
                </a>
              ))}
              <a
                href={`${BASE}/search?q=${encodeURIComponent(q.trim())}`}
                className="small"
                style={{
                  display: 'block', padding: '12px 20px', fontWeight: 700,
                  color: 'var(--vermilion-dark)', borderTop: '1px solid var(--line)',
                  background: 'var(--washi-2)',
                }}
              >
                See all {total.toLocaleString('en-US')} result{total === 1 ? '' : 's'} for “{q.trim()}” →
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
}
