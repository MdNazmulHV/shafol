'use client';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api, postJson, Modal, SectionHead, BASE, type Lang } from './shared';
import SiteImage from './SiteImage';
import {
  CATEGORY_COLORS, GEOGRAPHIC_REGIONS, KNOWLEDGE_CATEGORIES, KNOWLEDGE_SEASONS,
  PREFECTURES_47, type KnowledgePlace, type KnowledgeSummary,
} from '@/src/data/knowledge-shared';

interface Facets {
  total: number;
  regionCounts: Record<string, number>;
  prefectureCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
  seasonCounts: Record<string, number>;
}
interface PlacesResponse { total: number; results: KnowledgeSummary[]; facets: Facets }
type ViewMode = 'cards' | 'stations';

/* ---- offline stylized Japan: simplified island outlines, [lng, lat] ---- */
const ISLANDS: Array<Array<[number, number]>> = [
  // Hokkaido
  [[140.0, 42.6], [140.4, 43.3], [141.0, 43.9], [141.9, 44.2], [142.8, 44.0], [143.7, 44.1], [144.4, 43.9], [145.8, 44.0], [145.5, 43.3], [144.4, 43.0], [143.6, 42.2], [142.9, 42.0], [142.0, 42.3], [141.6, 42.6], [140.9, 41.8], [140.4, 42.0]],
  // Honshu
  [[140.9, 41.3], [141.5, 41.2], [141.9, 40.0], [141.6, 39.0], [141.0, 38.3], [141.0, 37.0], [140.9, 36.8], [140.4, 35.6], [140.0, 35.2], [139.8, 34.6], [138.9, 34.7], [138.2, 34.6], [137.3, 34.6], [136.9, 35.0], [136.2, 34.6], [135.8, 33.9], [135.2, 34.0], [135.0, 34.6], [134.2, 34.2], [133.0, 34.3], [132.1, 34.0], [131.7, 34.0], [131.0, 34.2], [130.9, 33.9], [131.1, 34.4], [132.0, 34.8], [133.3, 35.5], [134.3, 35.6], [135.8, 35.5], [136.1, 36.0], [137.0, 37.3], [137.3, 37.5], [137.0, 37.0], [138.2, 37.8], [139.1, 38.3], [139.8, 38.9], [140.0, 39.9], [140.4, 40.9]],
  // Shikoku
  [[134.7, 34.2], [134.2, 33.9], [133.7, 33.5], [133.0, 33.4], [132.7, 33.9], [132.1, 33.9], [132.0, 34.1], [133.0, 34.2], [134.0, 34.3]],
  // Kyushu
  [[130.9, 33.9], [131.7, 33.6], [131.9, 32.8], [131.7, 31.9], [131.0, 31.3], [130.6, 31.0], [130.2, 31.4], [129.9, 32.2], [129.7, 32.8], [130.2, 33.3], [130.4, 33.9]],
];
const REGION_LABELS: Array<{ name: string; lng: number; lat: number }> = [
  { name: 'Hokkaido', lng: 142.7, lat: 43.7 }, { name: 'Tohoku', lng: 140.9, lat: 39.3 },
  { name: 'Kanto', lng: 140.2, lat: 36.2 }, { name: 'Chubu', lng: 137.9, lat: 36.6 },
  { name: 'Kansai', lng: 135.7, lat: 34.9 }, { name: 'Chugoku', lng: 132.6, lat: 34.9 },
  { name: 'Shikoku', lng: 133.5, lat: 33.8 }, { name: 'Kyushu & Okinawa', lng: 130.7, lat: 32.6 },
];
const W = 800; const H = 880;
const proj = (lat: number, lng: number) => ({
  x: ((lng - 128.8) / (146.2 - 128.8)) * W,
  y: ((46.0 - lat) / (46.0 - 30.2)) * H,
});
/** Okinawa + far Pacific islands get labelled insets so the main map stays readable. */
function pinXY(p: KnowledgeSummary): { x: number; y: number; inset: string } {
  if (p.lat < 30.2 && p.lng < 132) { // Okinawa / Amami inset, bottom-left
    return { x: 30 + ((p.lng - 122.8) / (131.2 - 122.8)) * 190, y: H - 150 + ((29.6 - p.lat) / (29.6 - 23.8)) * 120, inset: 'okinawa' };
  }
  if (p.lat < 31 && p.lng >= 138) { // Ogasawara etc, bottom-right
    return { x: W - 210 + ((p.lng - 138) / (143 - 138)) * 180, y: H - 150 + ((31 - p.lat) / (31 - 23.8)) * 120, inset: 'pacific' };
  }
  const { x, y } = proj(p.lat, p.lng);
  return { x: Math.min(W - 6, Math.max(6, x)), y: Math.min(H - 6, Math.max(6, y)), inset: '' };
}

const SEASON_LABEL: Record<string, [string, string]> = {
  spring: ['Spring', 'বসন্ত'], summer: ['Summer', 'গ্রীষ্ম'], autumn: ['Autumn', 'শরৎ'],
  winter: ['Winter', 'শীত'], 'year-round': ['Year-round', 'সারা বছর'],
};
const fmtHours = (h: number | null, bn: boolean) => {
  if (h == null) return bn ? 'সময় অজানা' : 'time unknown';
  if (h < 8) return `~${Math.round(h * 10) / 10} ${bn ? 'ঘণ্টা' : 'h'}`;
  const d = Math.round((h / 8) * 10) / 10;
  return `~${d} ${bn ? 'দিন' : d === 1 ? 'day' : 'days'}`;
};

export default function KnowledgeMap({ lang, variant = 'section' }: { lang: Lang; variant?: 'section' | 'page' }) {
  const bn = lang === 'bn';
  const L = (en: string, bnText: string) => (bn ? bnText : en);

  const [q, setQ] = useState('');
  const [region, setRegion] = useState('');
  const [prefecture, setPrefecture] = useState('');
  const [category, setCategory] = useState('');
  const [season, setSeason] = useState('');
  const [hub, setHub] = useState('');
  const [mode, setMode] = useState<ViewMode>('cards');
  const [rows, setRows] = useState<KnowledgeSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [facets, setFacets] = useState<Facets | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<KnowledgeSummary | null>(null);
  const [detail, setDetail] = useState<KnowledgePlace | null>(null);
  const [shown, setShown] = useState(24);
  const [view, setView] = useState({ x: 0, y: 0, w: W, h: H });
  const [plan, setPlan] = useState<KnowledgeSummary[]>([]);
  const [planMsg, setPlanMsg] = useState('');
  const [saving, setSaving] = useState(false);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const reqSeq = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('uj-knowledge-plan') || '[]');
      if (Array.isArray(saved)) setPlan(saved.filter((p) => p && p.id && p.name));
    } catch { /* fresh plan */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem('uj-knowledge-plan', JSON.stringify(plan)); } catch { /* private mode */ }
  }, [plan]);

  const load = useCallback(async () => {
    const seq = ++reqSeq.current;
    // Cancel any in-flight places fetch so fast filter changes do not
    // queue stale full-dataset responses behind each other.
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    // 1000 still covers the full current dataset (917 places) for pins,
    // without asking the API for double its size on first load.
    const params = new URLSearchParams({ limit: '1000', ...(facets ? {} : { facets: '1' }) });
    if (q.trim()) params.set('q', q.trim());
    if (region) params.set('region', region);
    if (prefecture) params.set('prefecture', prefecture);
    if (category) params.set('category', category);
    if (season) params.set('season', season);
    const res = await api<PlacesResponse>(`/api/places?${params.toString()}`, { signal: controller.signal });
    if (controller.signal.aborted || seq !== reqSeq.current) return;
    setLoading(false);
    if (!res) { setFailed(true); return; }
    setFailed(false);
    setRows(res.results); setTotal(res.total); if (res.facets) setFacets(res.facets);
    setShown(24);
  }, [q, region, prefecture, category, season]);

  useEffect(() => {
    const t = setTimeout(load, q ? 350 : 0);
    return () => clearTimeout(t);
  }, [load, q]);
  useEffect(() => () => abortRef.current?.abort(), []);

  const visible = useMemo(
    () => (hub ? rows.filter((p) => p.stationHub === hub) : rows),
    [rows, hub],
  );

  /* Cluster pins into grid cells; cell size follows zoom so clusters break up. */
  const clusters = useMemo(() => {
    const cell = visible.length > 160 ? view.w / 13 : visible.length > 50 ? view.w / 19 : 0;
    if (!cell) return visible.map((p) => ({ key: p.id, items: [p], ...pinXY(p) }));
    const grid = new Map<string, KnowledgeSummary[]>();
    for (const p of visible) {
      const { x, y } = pinXY(p);
      const key = `${Math.floor(x / cell)}:${Math.floor(y / cell)}`;
      const arr = grid.get(key) ?? [];
      arr.push(p); grid.set(key, arr);
    }
    return [...grid.entries()].map(([key, items]) => {
      const pts = items.map(pinXY);
      return {
        key, items,
        x: pts.reduce((n, p) => n + p.x, 0) / pts.length,
        y: pts.reduce((n, p) => n + p.y, 0) / pts.length,
      };
    });
  }, [visible, view.w]);

  const hubs = useMemo(() => {
    const map = new Map<string, KnowledgeSummary[]>();
    for (const p of rows) {
      const arr = map.get(p.stationHub) ?? [];
      arr.push(p); map.set(p.stationHub, arr);
    }
    return [...map.entries()]
      .map(([name, items]) => ({ name, items }))
      .sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));
  }, [rows]);

  const zoomTo = (x: number, y: number, factor: number) => {
    setView((v) => {
      const w = Math.min(W, Math.max(150, v.w * factor));
      const h = w * (H / W);
      return {
        w, h,
        x: Math.min(W - w, Math.max(0, x - w / 2)),
        y: Math.min(H - h, Math.max(0, y - h / 2)),
      };
    });
  };
  const resetView = () => setView({ x: 0, y: 0, w: W, h: H });

  const openDetail = async (p: KnowledgeSummary) => {
    setSelected(p);
    const res = await api<{ place: KnowledgePlace }>(`/api/places/${encodeURIComponent(p.id)}`);
    setDetail(res?.place ?? ({ ...p, story: '', hiddenTip: '', pairWith: '', foodNearby: '', caution: '' } as KnowledgePlace));
  };

  const inPlan = (id: string) => plan.some((p) => p.id === id);
  const togglePlan = (p: KnowledgeSummary) => {
    setPlanMsg('');
    setPlan((prev) => (prev.some((x) => x.id === p.id) ? prev.filter((x) => x.id !== p.id) : [...prev, p]));
  };
  const movePlan = (i: number, dir: -1 | 1) => setPlan((prev) => {
    const next = [...prev];
    const j = i + dir;
    if (j < 0 || j >= next.length) return prev;
    const [item] = next.splice(i, 1);
    next.splice(j, 0, item as KnowledgeSummary);
    return next;
  });
  const planHours = plan.reduce((n, p) => n + (p.timeHours ?? 0), 0);
  const planText = () => [
    L('My Unseen Japan plan', 'আমার আনসিন জাপান পরিকল্পনা'),
    ...plan.map((p, i) => `${i + 1}. ${p.name} (${p.prefecture}) — ${p.timeNeeded} · ${p.stationHub}`),
    `${L('Total estimated time', 'মোট আনুমানিক সময়')}: ${fmtHours(planHours, bn)}`,
  ].join('\n');
  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planText());
      setPlanMsg(L('Plan copied ✓', 'পরিকল্পনা কপি হয়েছে ✓'));
    } catch {
      setPlanMsg(planText());
    }
  };
  const savePlan = async () => {
    setSaving(true);
    const res = await postJson<{ ok: boolean }>('/api/trips', {
      trip: {
        title: L('Knowledge Map itinerary', 'নলেজ ম্যাপ ভ্রমণসূচি'),
        days: Math.max(1, Math.ceil(planHours / 8)),
        travellers: 1,
        stops: plan.map((p) => p.name.slice(0, 100)),
        budgetYen: 0,
        plan: { source: 'knowledge-map', placeIds: plan.map((p) => p.id), totalHours: planHours },
      },
    });
    setSaving(false);
    setPlanMsg(res?.ok
      ? L('Saved to your trips ✓', 'আপনার ট্রিপে সেভ হয়েছে ✓')
      : L('Could not save — copy the plan text instead.', 'সেভ করা যায়নি — পরিকল্পনার লেখা কপি করুন।'));
  };

  const clearFilters = () => {
    setQ(''); setRegion(''); setPrefecture(''); setCategory(''); setSeason(''); setHub('');
    resetView();
  };
  const anyFilter = Boolean(q || region || prefecture || category || season || hub);
  const pinR = Math.max(3.2, view.w * 0.0075);
  const grandTotal = facets?.total ?? total;

  const detailRows: Array<[string, string]> = detail ? [
    [L('Why famous', 'কেন বিখ্যাত'), detail.whyFamous],
    [L('The story', 'গল্প'), detail.story],
    [L('Hidden tip', 'গোপন টিপস'), detail.hiddenTip],
    [L('Best season', 'সেরা মৌসুম'), detail.bestSeason],
    [L('Nearest station', 'নিকটতম স্টেশন'), detail.nearestStation],
    [L('Time needed', 'প্রয়োজনীয় সময়'), detail.timeNeeded],
    [L('Pair with', 'সাথে দেখুন'), detail.pairWith],
    [L('Food nearby', 'কাছের খাবার'), detail.foodNearby],
    [L('Caution', 'সতর্কতা'), detail.caution],
  ].filter(([, v]) => v) as Array<[string, string]> : [];

  const body = (
    <>
      {/* Region stats — click to filter */}
      <div className="km-stats" role="group" aria-label={L('Places by region', 'অঞ্চল অনুযায়ী স্থান')}>
        {GEOGRAPHIC_REGIONS.map((r) => (
          <button key={r} type="button" className={`km-stat ${region === r ? 'on' : ''}`}
            onClick={() => { setRegion(region === r ? '' : r); setHub(''); }}>
            <b>{facets?.regionCounts[r] ?? '–'}</b><span>{r}</span>
          </button>
        ))}
        <button type="button" className={`km-stat ${region === 'Nationwide' ? 'on' : ''}`}
          onClick={() => { setRegion(region === 'Nationwide' ? '' : 'Nationwide'); setHub(''); }}>
          <b>{facets?.regionCounts.Nationwide ?? '–'}</b><span>{L('Nationwide guides', 'সারা দেশের গাইড')}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="km-filters panel">
        <div className="km-filter-grid">
          <div className="grow">
            <label className="lbl" htmlFor="km-q">{L('Search places, stations, food…', 'স্থান, স্টেশন, খাবার খুঁজুন…')}</label>
            <input id="km-q" className="field" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={L('e.g. Kyoto, onsen, Ghibli, ramen', 'যেমন Kyoto, onsen, Ghibli, ramen')} />
          </div>
          <div>
            <label className="lbl" htmlFor="km-pref">{L('Prefecture (47)', 'প্রিফেকচার (৪৭)')}</label>
            <select id="km-pref" className="field" value={prefecture}
              onChange={(e) => { setPrefecture(e.target.value); setHub(''); }}>
              <option value="">{L('All prefectures', 'সব প্রিফেকচার')}</option>
              {PREFECTURES_47.map((p) => (
                <option key={p} value={p}>{p} ({facets?.prefectureCounts[p] ?? 0})</option>
              ))}
              <option value="Nationwide">{L('Nationwide', 'সারা দেশ')} ({facets?.prefectureCounts.Nationwide ?? 0})</option>
            </select>
          </div>
          <div>
            <label className="lbl" htmlFor="km-season">{L('Season', 'মৌসুম')}</label>
            <select id="km-season" className="field" value={season} onChange={(e) => setSeason(e.target.value)}>
              <option value="">{L('Any season', 'যেকোনো মৌসুম')}</option>
              {KNOWLEDGE_SEASONS.map((s) => (
                <option key={s} value={s}>{SEASON_LABEL[s]?.[bn ? 1 : 0]} ({facets?.seasonCounts[s] ?? 0})</option>
              ))}
            </select>
          </div>
        </div>
        <div className="chip-row" style={{ marginTop: 14 }} role="group" aria-label={L('Category', 'ক্যাটাগরি')}>
          <button type="button" className={`chip ${!category ? 'on' : ''}`} onClick={() => setCategory('')}>
            {L('All categories', 'সব ক্যাটাগরি')}
          </button>
          {KNOWLEDGE_CATEGORIES.map((c) => (
            <button key={c} type="button" className={`chip ${category === c ? 'on' : ''}`}
              onClick={() => setCategory(category === c ? '' : c)}>
              <span className="km-dot" style={{ background: CATEGORY_COLORS[c] }} aria-hidden="true" />
              {c} ({facets?.categoryCounts[c] ?? 0})
            </button>
          ))}
        </div>
        <div className="km-filter-foot">
          <p className="small muted" aria-live="polite">
            {loading ? L('Loading places…', 'স্থান লোড হচ্ছে…')
              : `${visible.length} ${L('of', '/')} ${grandTotal} ${L('places shown', 'টি স্থান দেখানো হচ্ছে')}${hub ? ` · ${hub}` : ''}`}
          </p>
          {anyFilter && (
            <button type="button" className="btn btn-sm btn-ghost" onClick={clearFilters}>
              {L('Clear filters', 'ফিল্টার মুছুন')}
            </button>
          )}
        </div>
      </div>

      {failed && (
        <div className="notice" style={{ marginBottom: 22 }}>
          {L('Places could not be loaded. ', 'স্থান লোড করা যায়নি। ')}
          <button type="button" className="btn btn-sm" onClick={load}>{L('Retry', 'আবার চেষ্টা করুন')}</button>
        </div>
      )}

      <div className="km-layout">
        {/* Map */}
        <div className="km-map-wrap" ref={mapRef}>
          <div className="km-map-tools">
            <button type="button" className="icon-btn" aria-label={L('Zoom in', 'জুম ইন')}
              onClick={() => zoomTo(view.x + view.w / 2, view.y + view.h / 2, 0.62)}>+</button>
            <button type="button" className="icon-btn" aria-label={L('Zoom out', 'জুম আউট')}
              onClick={() => zoomTo(view.x + view.w / 2, view.y + view.h / 2, 1.6)}>−</button>
            <button type="button" className="chip" onClick={resetView}>{L('Reset view', 'ভিউ রিসেট')}</button>
          </div>
          <svg className="km-map" viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
            role="group" aria-label={L('Interactive knowledge map of Japan', 'জাপানের ইন্টারঅ্যাক্টিভ নলেজ মানচিত্র')}>
            <rect x={0} y={0} width={W} height={H} className="km-sea" />
            {ISLANDS.map((pts, i) => (
              <polygon key={i} className="km-land"
                points={pts.map(([lng, lat]) => { const p = proj(lat, lng); return `${p.x},${p.y}`; }).join(' ')} />
            ))}
            {/* insets */}
            <g>
              <rect x={18} y={H - 162} width={214} height={144} rx={14} className="km-inset" />
              <text x={30} y={H - 140} className="km-inset-label">{L('Okinawa & Amami', 'ওকিনাওয়া ও আমামি')}</text>
              <rect x={W - 222} y={H - 162} width={204} height={144} rx={14} className="km-inset" />
              <text x={W - 210} y={H - 140} className="km-inset-label">{L('Far Pacific islands', 'দূরের প্রশান্ত দ্বীপ')}</text>
            </g>
            {REGION_LABELS.map((r) => {
              const p = proj(r.lat, r.lng);
              return (
                <text key={r.name} x={p.x} y={p.y} textAnchor="middle"
                  className={`km-region-label ${region === r.name ? 'on' : ''}`}>{r.name}</text>
              );
            })}
            {clusters.map((c) => {
              if (c.items.length > 1) {
                const r = Math.max(13, view.w * 0.026) + Math.min(12, c.items.length / 6);
                return (
                  <g key={c.key} className="km-cluster" role="button" tabIndex={0}
                    aria-label={`${c.items.length} ${L('places — tap to zoom in', 'টি স্থান — জুম করতে ট্যাপ করুন')}`}
                    onClick={() => zoomTo(c.x, c.y, 0.45)}
                    onKeyDown={(e) => { if (e.key === 'Enter') zoomTo(c.x, c.y, 0.45); }}>
                    <circle cx={c.x} cy={c.y} r={r} />
                    <text x={c.x} y={c.y + r * 0.36} textAnchor="middle" fontSize={r * 0.92}>{c.items.length}</text>
                  </g>
                );
              }
              const p = c.items[0] as KnowledgeSummary;
              const isSel = selected?.id === p.id;
              return (
                <circle key={c.key} cx={c.x} cy={c.y} r={isSel ? pinR * 1.9 : pinR}
                  className={`km-pin ${isSel ? 'sel' : ''}`}
                  fill={CATEGORY_COLORS[p.categories[0] ?? 'Famous']}
                  role="button" tabIndex={0}
                  aria-label={`${p.name}, ${p.prefecture}`}
                  onClick={() => setSelected(p)}
                  onKeyDown={(e) => { if (e.key === 'Enter') setSelected(p); }}>
                  <title>{p.name} · {p.prefecture}</title>
                </circle>
              );
            })}
          </svg>
          <p className="small muted" style={{ marginTop: 8 }}>
            {L('Tap a cluster to zoom in, a pin for its story. Pins marked approximate sit near their prefecture centre until exact coordinates land.',
              'ক্লাস্টারে ট্যাপ করলে জুম হবে, পিনে ট্যাপ করলে গল্প দেখাবে। আনুমানিক পিনগুলো সঠিক স্থানাঙ্ক আসা পর্যন্ত প্রিফেকচারের কেন্দ্রের কাছে বসানো।')}
          </p>
        </div>

        {/* Side panel: selection + itinerary */}
        <div className="km-side">
          {selected ? (
            <div className="panel km-selected" aria-live="polite">
              <SiteImage
                image={selected.image}
                alt={selected.name}
                lang={lang}
                ratio="21-9"
                fallbackLabel={selected.japanese || selected.name}
              />
              <div>
                {selected.categories.map((c) => <span key={c} className="tag" style={{ marginRight: 6 }}>{c}</span>)}
                <span className="tag tag-indigo">{selected.prefecture}</span>
              </div>
              <h3 style={{ margin: '10px 0 2px' }}>{selected.name}</h3>
              {selected.japanese && <p className="muted small">{selected.japanese} · {selected.type}</p>}
              <p className="small" style={{ marginTop: 8 }}>{selected.whyFamous}</p>
              <p className="small muted" style={{ marginTop: 8 }}>
                🚉 {selected.stationHub} · 🕐 {selected.timeNeeded} · 🗓 {selected.bestSeason}
                {selected.coordPrecision !== 'exact' && ` · 📍 ${L('approximate pin', 'আনুমানিক পিন')}`}
              </p>
              <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-sm" onClick={() => openDetail(selected)}>
                  {L('Full story', 'পুরো গল্প')}
                </button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => togglePlan(selected)}>
                  {inPlan(selected.id) ? L('Remove from plan', 'পরিকল্পনা থেকে বাদ দিন') : L('Add to itinerary', 'ভ্রমণসূচিতে যোগ করুন')}
                </button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setSelected(null)}>
                  {L('Close', 'বন্ধ করুন')}
                </button>
              </div>
            </div>
          ) : (
            <div className="panel">
              <h3>{L('Pick a pin or a card', 'পিন বা কার্ড বেছে নিন')}</h3>
              <p className="muted small">
                {L('Every place carries its story, hidden tip, nearest station, food nearby and cautions — the whole knowledge base on one map.',
                  'প্রতিটি স্থানের গল্প, গোপন টিপস, নিকটতম স্টেশন, কাছের খাবার আর সতর্কতা — পুরো জ্ঞানভাণ্ডার এক মানচিত্রে।')}
              </p>
            </div>
          )}

          <div className="panel km-plan">
            <h3>{L('My itinerary', 'আমার ভ্রমণসূচি')} ({plan.length})</h3>
            {plan.length === 0 ? (
              <p className="muted small">{L('Add places from the map or cards to build a route with a total time estimate.',
                'মানচিত্র বা কার্ড থেকে স্থান যোগ করে মোট সময়সহ রুট বানান।')}</p>
            ) : (
              <>
                <ol className="km-plan-list">
                  {plan.map((p, i) => (
                    <li key={p.id}>
                      <span className="km-plan-name">
                        <b>{p.name}</b>
                        <span className="muted small"> {p.prefecture} · {fmtHours(p.timeHours, bn)}</span>
                      </span>
                      <span className="km-plan-btns">
                        <button type="button" className="qty-btn" aria-label={L('Move up', 'উপরে নিন')} disabled={i === 0} onClick={() => movePlan(i, -1)}>↑</button>
                        <button type="button" className="qty-btn" aria-label={L('Move down', 'নিচে নিন')} disabled={i === plan.length - 1} onClick={() => movePlan(i, 1)}>↓</button>
                        <button type="button" className="qty-btn" aria-label={L('Remove', 'বাদ দিন')} onClick={() => togglePlan(p)}>✕</button>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="small" style={{ margin: '10px 0' }}>
                  {L('Total estimated time', 'মোট আনুমানিক সময়')}: <b>{fmtHours(planHours, bn)}</b>
                  {' '}({L('about', 'প্রায়')} {Math.max(1, Math.ceil(planHours / 8))} {L('sightseeing days', 'দিনের ঘোরাঘুরি')})
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-sm" disabled={saving} onClick={savePlan}>
                    {saving ? L('Saving…', 'সেভ হচ্ছে…') : L('Save to my trips', 'আমার ট্রিপে সেভ করুন')}
                  </button>
                  <button type="button" className="btn btn-sm btn-ghost" onClick={copyPlan}>
                    {L('Copy plan text', 'পরিকল্পনার লেখা কপি করুন')}
                  </button>
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => { setPlan([]); setPlanMsg(''); }}>
                    {L('Clear', 'মুছুন')}
                  </button>
                </div>
              </>
            )}
            {planMsg && <p className="notice" style={{ marginTop: 12, whiteSpace: 'pre-wrap' }}>{planMsg}</p>}
          </div>
        </div>
      </div>

      {/* Results: cards or station hubs */}
      <div className="km-results-head">
        <h3>{mode === 'cards'
          ? L('Places', 'স্থানসমূহ')
          : L('Station-anchored clusters', 'স্টেশন-কেন্দ্রিক ক্লাস্টার')}</h3>
        <div className="chip-row" role="group" aria-label={L('Results view', 'ফলাফলের ভিউ')}>
          <button type="button" className={`chip ${mode === 'cards' ? 'on' : ''}`} onClick={() => setMode('cards')}>
            {L('Cards', 'কার্ড')}
          </button>
          <button type="button" className={`chip ${mode === 'stations' ? 'on' : ''}`} onClick={() => setMode('stations')}>
            🚉 {L('By station hub', 'স্টেশন হাব অনুযায়ী')} ({hubs.length})
          </button>
          {hub && (
            <button type="button" className="chip on" onClick={() => setHub('')}>
              {hub} ✕
            </button>
          )}
        </div>
      </div>

      {mode === 'stations' ? (
        <div className="km-hubs">
          {hubs.slice(0, 60).map((h) => (
            <div key={h.name} className="panel km-hub">
              <button type="button" className="km-hub-head" onClick={() => { setHub(hub === h.name ? '' : h.name); setMode('cards'); }}>
                <span>🚉 <b>{h.name}</b></span>
                <span className="tag tag-indigo">{h.items.length} {L('places', 'টি স্থান')}</span>
              </button>
              <ul>
                {h.items.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <button type="button" className="km-hub-place" onClick={() => setSelected(p)}>
                      {p.name} <span className="muted">· {p.prefecture}</span>
                    </button>
                  </li>
                ))}
                {h.items.length > 6 && <li className="muted small">+{h.items.length - 6} {L('more — tap the hub to filter', 'আরও — ফিল্টার করতে হাবে ট্যাপ করুন')}</li>}
              </ul>
            </div>
          ))}
          {hubs.length === 0 && !loading && <div className="empty">{L('No station hubs match these filters.', 'এই ফিল্টারে কোনো স্টেশন হাব নেই।')}</div>}
        </div>
      ) : (
        <>
          <div className="grid grid-4">
            {visible.slice(0, shown).map((p) => (
              <div key={p.id} className={`card km-card ${selected?.id === p.id ? 'sel' : ''}`}>
                <SiteImage
                  image={p.image}
                  alt={p.name}
                  lang={lang}
                  fallbackLabel={p.japanese || p.name}
                />
                <button type="button" className="km-card-main" onClick={() => {
                  setSelected(p);
                  mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}>
                  <span className="km-card-top">
                    <span className="km-dot" style={{ background: CATEGORY_COLORS[p.categories[0] ?? 'Famous'] }} aria-hidden="true" />
                    <span className="tag">{p.categories[0]}</span>
                    <span className="tag tag-indigo">{p.prefecture}</span>
                  </span>
                  <b className="km-card-name">{p.name}</b>
                  {p.japanese && <span className="muted small">{p.japanese}</span>}
                  <span className="small muted km-card-why">{p.whyFamous}</span>
                  <span className="small muted">🚉 {p.stationHub} · 🕐 {p.timeNeeded}</span>
                </button>
                <div className="km-card-actions">
                  <a className="btn btn-sm" href={`${BASE}/places/${p.id}`}>
                    {L('Full story →', 'পুরো গল্প →')}
                  </a>
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => openDetail(p)}>
                    {L('Story', 'গল্প')}
                  </button>
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => togglePlan(p)}>
                    {inPlan(p.id) ? `✓ ${L('In plan', 'পরিকল্পনায় আছে')}` : `+ ${L('Itinerary', 'ভ্রমণসূচি')}`}
                  </button>
                </div>
              </div>
            ))}
          </div>
          {visible.length === 0 && !loading && !failed && (
            <div className="empty" style={{ marginTop: 10 }}>
              {L('No places match — try clearing a filter.', 'কোনো স্থান মিলল না — একটি ফিল্টার মুছে দেখুন।')}
            </div>
          )}
          {visible.length > shown && (
            <div style={{ textAlign: 'center', marginTop: 26 }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShown((s) => s + 24)}>
                {L('Show more', 'আরও দেখান')} ({visible.length - shown} {L('left', 'বাকি')})
              </button>
            </div>
          )}
        </>
      )}

      {detail && (
        <Modal wide title={detail.name} onClose={() => setDetail(null)}>
          <SiteImage
            image={detail.image}
            alt={detail.name}
            lang={lang}
            credit
            fallbackLabel={detail.japanese || detail.name}
          />
          <div>
            {detail.categories.map((c) => <span key={c} className="tag" style={{ marginRight: 6 }}>{c}</span>)}
            <span className="tag tag-indigo">{detail.region}</span>{' '}
            <span className="tag tag-indigo">{detail.prefecture}</span>{' '}
            {detail.seasons.map((s) => (
              <span key={s} className="tag tag-indigo" style={{ marginRight: 4 }}>{SEASON_LABEL[s]?.[bn ? 1 : 0] ?? s}</span>
            ))}
          </div>
          {detail.japanese && <p className="muted" style={{ marginTop: 10 }}>{detail.japanese} · {detail.type}</p>}
          <div className="detail-grid">
            {detailRows.map(([label, value]) => (
              <div key={label} className="detail-cell"><b>{label}</b>{value}</div>
            ))}
            <div className="detail-cell">
              <b>{L('Map pin', 'মানচিত্রের পিন')}</b>
              {detail.lat.toFixed(4)}, {detail.lng.toFixed(4)} · {detail.coordPrecision === 'exact'
                ? L('exact coordinates', 'সঠিক স্থানাঙ্ক')
                : L('approximate (prefecture centre area)', 'আনুমানিক (প্রিফেকচারের কেন্দ্রের কাছে)')}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
            <a className="btn btn-sm" href={`${BASE}/places/${detail.id}`}>
              {L('Full story →', 'পুরো গল্প →')}
            </a>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => togglePlan(detail)}>
              {inPlan(detail.id) ? L('Remove from itinerary', 'ভ্রমণসূচি থেকে বাদ দিন') : L('Add to itinerary', 'ভ্রমণসূচিতে যোগ করুন')}
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => setDetail(null)}>
              {L('Close', 'বন্ধ করুন')}
            </button>
          </div>
        </Modal>
      )}
    </>
  );

  if (variant === 'page') return <div className="wrap">{body}</div>;

  return (
    <section className="section section-alt" id="knowledge-map">
      <span id="tourist-map" aria-hidden="true" />
      <div className="wrap">
        <SectionHead no="05" eyebrow={L('Pin by pin · জ্ঞান মানচিত্র', 'পিনে পিনে · Knowledge Map')}
          title={L('Knowledge Map', 'জ্ঞান মানচিত্র')}
          sub={L(
            `${grandTotal || '…'} places with stories, hidden tips, stations and food — filter by region, prefecture, category and season, tap a pin, and build your itinerary.`,
            `${grandTotal || '…'}টি স্থান — গল্প, গোপন টিপস, স্টেশন আর খাবারসহ। অঞ্চল, প্রিফেকচার, ক্যাটাগরি ও মৌসুম দিয়ে ফিল্টার করুন, পিনে ট্যাপ করুন, ভ্রমণসূচি বানান।`,
          )} />
        {body}
        <div style={{ textAlign: 'center', marginTop: 34 }}>
          <a className="btn" href={`${BASE}/knowledge-map`}>
            {L('Open the full Knowledge Map page', 'পুরো জ্ঞান মানচিত্রের পেজ খুলুন')} →
          </a>
        </div>
      </div>
    </section>
  );
}
