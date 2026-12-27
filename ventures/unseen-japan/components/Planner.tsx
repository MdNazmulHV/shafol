'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { PREFECTURES } from '@/src/data/prefectures';
import { PLACES } from '@/src/data/places';
import { api, postJson, isApiOk, haversineKm, yen, SectionHead, Reveal, BASE, type Lang, type Prefecture, type Place } from './shared';

const PREFS = PREFECTURES as unknown as Prefecture[];
const ALL_PLACES = PLACES as unknown as Place[];
const byName = (n: string): Prefecture | undefined => PREFS.find((p) => p.name.toLowerCase() === n.toLowerCase());

interface Preset { id: string; name: string; nameBn: string; desc: string; prefs: string[]; days: number; }
const PRESETS: Preset[] = [
  { id: 'golden', name: 'Golden Route', nameBn: 'গোল্ডেন রুট', desc: 'Tokyo → Hakone → Kyoto → Nara → Osaka, the classic first Japan.', prefs: ['Tokyo', 'Kanagawa', 'Shizuoka', 'Kyoto', 'Nara', 'Osaka'], days: 7 },
  { id: 'hokkaido', name: 'Hokkaido Winter', nameBn: 'হোক্কাইডো শীত', desc: 'Snow festivals, drift ice and steaming ramen in the far north.', prefs: ['Hokkaido', 'Aomori', 'Akita'], days: 5 },
  { id: 'kyushu', name: 'Kyushu Onsen', nameBn: 'কিউশু অনসেন', desc: 'Volcanoes, hot-spring towns and tonkotsu ramen.', prefs: ['Fukuoka', 'Oita', 'Kumamoto', 'Kagoshima'], days: 6 },
  { id: 'shikoku', name: 'Shikoku Slow', nameBn: 'শিকোকু ধীরে', desc: 'Pilgrim trails, whirlpools and Japan at walking pace.', prefs: ['Tokushima', 'Kagawa', 'Ehime', 'Kochi'], days: 6 },
];

interface DayPlan { day: number; prefecture: string; stops: string[]; travelNote: string; }
interface KnowledgeSuggestion {
  id: string; name: string; prefecture: string; categories: string[];
  whyFamous: string; stationHub: string; timeNeeded: string;
}

interface SavedTrip {
  id?: string;
  // API shape (POST/GET /api/trips): title, stops, budgetYen.
  title?: string; stops?: string[]; budgetYen?: number;
  // Legacy/local fields kept optional so older payloads still render.
  name?: string; prefectures?: string[]; style?: string; totalYen?: number;
  days?: number; travellers?: number; createdAt?: string;
  plan?: unknown;
  [k: string]: unknown;
}

export default function Planner({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [presetId, setPresetId] = useState<string>('');
  const [selected, setSelected] = useState<string[]>(['Tokyo', 'Kyoto', 'Osaka']);
  const [days, setDays] = useState(5);
  const [travellers, setTravellers] = useState(2);
  const [style, setStyle] = useState<'budget' | 'comfort'>('comfort');
  const [plan, setPlan] = useState<DayPlan[]>([]);
  const [saved, setSaved] = useState<SavedTrip[]>([]);
  const [msg, setMsg] = useState('');
  const [suggestions, setSuggestions] = useState<KnowledgeSuggestion[]>([]);
  const [addedStops, setAddedStops] = useState<KnowledgeSuggestion[]>([]);

  useEffect(() => {
    api<{ trips?: SavedTrip[] }>('/api/trips').then((d) => { if (d?.trips) setSaved(d.trips); });
    const onAdd = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (name && byName(name)) setSelected((s) => (s.includes(name) ? s : [...s, name]));
    };
    const addParam = new URLSearchParams(window.location.search).get('add');
    if (addParam && byName(addParam)) setSelected((s) => (s.includes(addParam) ? s : [...s, addParam]));
    window.addEventListener('add-to-planner', onAdd);
    return () => window.removeEventListener('add-to-planner', onAdd);
  }, []);

  useEffect(() => {
    let alive = true;
    const targets = selected.slice(0, 4);
    if (!targets.length) { setSuggestions([]); return; }
    Promise.all(targets.map((prefecture) =>
      api<{ results?: KnowledgeSuggestion[] }>(
        `/api/places?prefecture=${encodeURIComponent(prefecture)}&limit=4`,
      ))).then((slices) => {
      if (!alive) return;
      const merged = slices.flatMap((d) => d?.results ?? []);
      setSuggestions(merged.filter(
        (place, i) => merged.findIndex((other) => other.id === place.id) === i,
      ).slice(0, 9));
    });
    return () => { alive = false; };
  }, [selected]);

  const toggleStop = (place: KnowledgeSuggestion) => {
    setAddedStops((stops) => (stops.some((stop) => stop.id === place.id)
      ? stops.filter((stop) => stop.id !== place.id)
      : [...stops, place]));
  };

  const toggle = (name: string) => {
    setPresetId('');
    setSelected((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));
  };
  const applyPreset = (p: Preset) => {
    setPresetId(p.id);
    setSelected(p.prefs.filter((n) => byName(n)));
    setDays(p.days);
  };

  const chosen = useMemo(() => selected.map(byName).filter((p): p is Prefecture => Boolean(p)), [selected]);

  const budget = useMemo(() => {
    if (!chosen.length || !days) return null;
    const mult = style === 'budget' ? 0.65 : 1.25;
    const avgDay = chosen.reduce((s, p) => s + p.costPerDayYen, 0) / chosen.length;
    const stayFood = avgDay * mult * days;
    let km = 0;
    for (let i = 1; i < chosen.length; i++) {
      const a = chosen[i - 1] as Prefecture, b = chosen[i] as Prefecture;
      km += haversineKm(a.lat, a.lng, b.lat, b.lng);
    }
    const transport = Math.max(3000, km * 24); // rough rail estimate per person
    const activities = 2500 * days * (style === 'budget' ? 0.7 : 1.2);
    const perPerson = stayFood + transport + activities;
    return { stayFood, transport, activities, perPerson, total: perPerson * travellers, km: Math.round(km) };
  }, [chosen, days, style, travellers]);

  const generate = () => {
    if (!chosen.length) return;
    const out: DayPlan[] = [];
    for (let d = 0; d < days; d++) {
      const pref = chosen[Math.min(chosen.length - 1, Math.floor((d / days) * chosen.length))] as Prefecture;
      const pool = ALL_PLACES.filter((pl) => pl.prefecture.toLowerCase() === pref.name.toLowerCase()).map((pl) => pl.name);
      const stops = (pool.length ? pool : pref.places).slice((d % 2) * 2, (d % 2) * 2 + 3);
      let travelNote = bn ? 'একই এলাকায় ধীরে ঘুরুন' : 'Explore locally at an easy pace';
      const prev = out[out.length - 1];
      if (prev && prev.prefecture !== pref.name) {
        const from = byName(prev.prefecture);
        if (from) {
          const km = haversineKm(from.lat, from.lng, pref.lat, pref.lng);
          const hrs = Math.max(0.5, km / 160);
          travelNote = `${prev.prefecture} → ${pref.name}: ~${Math.round(km)} km, ${bn ? 'আনুমানিক' : 'about'} ${hrs.toFixed(1)}h ${bn ? 'ট্রেনে (আনুমানিক)' : 'by train (estimate)'}`;
        }
      }
      out.push({
        day: d + 1, prefecture: pref.name,
        stops: stops.length ? stops : [pref.hiddenGem],
        travelNote,
      });
    }
    for (const stop of addedStops) {
      const day = out.find((d) => d.prefecture === stop.prefecture) ?? out[0];
      if (day && !day.stops.includes(stop.name)) day.stops.push(stop.name);
    }
    setPlan(out);
  };

  const saveTrip = async () => {
    // API contract: { trip: { title, days, travellers, stops, budgetYen, plan? } }
    const stops = [...new Set([...selected, ...addedStops.map((stop) => stop.name)])]
      .map((stop) => stop.slice(0, 100))
      .slice(0, 50);
    const trip = {
      title: `${selected.join(' · ')} (${days}d)`.slice(0, 200),
      days, travellers, stops,
      budgetYen: budget ? Math.round(budget.total) : 0,
      plan: {
        prefectures: selected, style, days: plan,
        knowledgeStops: addedStops.map((stop) => ({ id: stop.id, name: stop.name, prefecture: stop.prefecture })),
      },
    };
    const res = await postJson<{ ok?: boolean; durable?: boolean; trip?: SavedTrip }>('/api/trips', { trip });
    if (isApiOk(res) && res?.trip) {
      const stored = res.trip;
      setSaved((s) => [stored, ...s]);
      setMsg(res?.durable === false
        ? (bn ? 'এখনকার মতো পাওয়া গেছে — সার্ভারে স্থায়ী সংরক্ষণ এখনো চালু হয়নি, তাই ট্রিপটি পরে নাও থাকতে পারে। নিজের কাছে একটি কপি রাখুন।'
              : 'Received for now — server storage is not configured yet, so this trip may not stay saved. Keep your own copy.')
        : (bn ? 'ট্রিপ সেভ হয়েছে ✓' : 'Trip saved ✓'));
    } else {
      setMsg(bn ? 'ট্রিপ সেভ করা যায়নি — আবার চেষ্টা করুন।' : 'Could not save the trip — please try again.');
    }
    setTimeout(() => setMsg(''), res?.durable === false ? 9000 : 3000);
  };

  return (
    <section className="section section-dark" id="planner">
      <div className="wrap">
        <SectionHead no="03" eyebrow={bn ? 'নিজের মতো করে' : 'Build your route'}
          title={bn ? 'ট্রিপ প্ল্যানার' : 'Trip Planner'}
          sub={bn ? 'একটি প্রিসেট বেছে নিন অথবা নিজের প্রিফেকচার সাজান — দিন অনুযায়ী পরিকল্পনা আর আনুমানিক বাজেট পেয়ে যাবেন।'
                  : 'Start from a preset or pick your own prefectures — get a day-by-day plan with travel estimates and a budget in yen.'} />

        <div className="preset-grid">
          {PRESETS.map((p) => (
            <button key={p.id} type="button" className={`preset ${presetId === p.id ? 'on' : ''}`} onClick={() => applyPreset(p)}>
              <h3>{bn ? p.nameBn : p.name}</h3>
              <p className="small" style={{ color: '#c3cdea' }}>{p.desc}</p>
              <p className="small" style={{ marginTop: 8 }}>{p.prefs.join(' → ')} · {p.days} {bn ? 'দিন' : 'days'}</p>
            </button>
          ))}
        </div>

        <label className="lbl">{bn ? 'প্রিফেকচার বেছে নিন' : 'Choose prefectures'} ({selected.length})</label>
        <div className="chip-row" style={{ maxHeight: 150, overflowY: 'auto', paddingRight: 4 }}>
          {PREFS.map((p) => (
            <button key={p.id} type="button" className={`chip ${selected.includes(p.name) ? 'on' : ''}`}
              aria-pressed={selected.includes(p.name)} onClick={() => toggle(p.name)}>
              {selected.includes(p.name) ? '✓ ' : ''}{p.name}
            </button>
          ))}
        </div>

        <div className="planner-controls">
          <div>
            <label className="lbl" htmlFor="pl-days">{bn ? 'দিন' : 'Days'}: {days}</label>
            <input id="pl-days" type="range" min={1} max={21} value={days} onChange={(e) => setDays(Number(e.target.value))} style={{ width: '100%' }} />
          </div>
          <div>
            <label className="lbl" htmlFor="pl-trav">{bn ? 'ভ্রমণকারী' : 'Travellers'}</label>
            <input id="pl-trav" className="field" type="number" min={1} max={20} value={travellers}
              onChange={(e) => setTravellers(Math.max(1, Number(e.target.value) || 1))} />
          </div>
          <div>
            <label className="lbl">{bn ? 'স্টাইল' : 'Style'}</label>
            <div className="chip-row">
              <button type="button" className={`chip ${style === 'budget' ? 'on' : ''}`} onClick={() => setStyle('budget')}>🎒 {bn ? 'বাজেট' : 'Budget'}</button>
              <button type="button" className={`chip ${style === 'comfort' ? 'on' : ''}`} onClick={() => setStyle('comfort')}>🏨 {bn ? 'আরামদায়ক' : 'Comfort'}</button>
            </div>
          </div>
          <div style={{ alignSelf: 'end', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn" disabled={!chosen.length} onClick={generate}>
              {bn ? 'পরিকল্পনা তৈরি করুন' : 'Generate plan'}
            </button>
            <button type="button" className="btn btn-light" disabled={!chosen.length} onClick={() => void saveTrip()}>
              {bn ? 'ট্রিপ সেভ করুন' : 'Save trip'}
            </button>
          </div>
        </div>
        {msg && <p className="notice" style={{ marginBottom: 18 }}>{msg}</p>}

        {suggestions.length > 0 && (
          <div style={{ marginBottom: 26 }}>
            <h3 style={{ color: '#fff', marginBottom: 6 }}>
              ✿ {bn ? 'আপনার প্রিফেকচারের জন্য জ্ঞান হাবের পছন্দ' : 'From the Knowledge Hub for your prefectures'}
            </h3>
            <p className="small" style={{ color: '#c3cdea', marginBottom: 16 }}>
              {bn
                ? '৯১৭টি স্থান থেকে বাছাই — পরিকল্পনায় যোগ করুন অথবা পুরো গল্প পড়ুন।'
                : 'Picked from the 917 places — add them to your plan or read the full story.'}{' '}
              <a href={`${BASE}/hub`} style={{ fontWeight: 700, color: '#ffd9a0' }}>
                {bn ? 'জ্ঞান হাব →' : 'Knowledge Hub →'}
              </a>
            </p>
            <div className="grid grid-3">
              {suggestions.map((place) => {
                const added = addedStops.some((stop) => stop.id === place.id);
                return (
                  <div key={place.id} className="day-card">
                    <h4>
                      <a href={`${BASE}/places/${place.id}`} style={{ color: '#ffd9a0' }}>{place.name}</a>
                    </h4>
                    <p className="small" style={{ color: '#c3cdea' }}>
                      {place.prefecture}{place.categories[0] ? ` · ${place.categories[0]}` : ''}
                      {place.stationHub ? ` · 🚉 ${place.stationHub}` : ''}
                      {place.timeNeeded ? ` · 🕐 ${place.timeNeeded}` : ''}
                    </p>
                    <p className="small" style={{ marginTop: 8 }}>{place.whyFamous}</p>
                    <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
                      <button type="button" className={`chip ${added ? 'on' : ''}`}
                        aria-pressed={added} onClick={() => toggleStop(place)}>
                        {added ? `✓ ${bn ? 'পরিকল্পনায় আছে' : 'In plan'}` : `+ ${bn ? 'পরিকল্পনায় যোগ করুন' : 'Add to plan'}`}
                      </button>
                      <a className="chip" href={`${BASE}/places/${place.id}`}>
                        {bn ? 'পুরো গল্প →' : 'Full story →'}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
            {addedStops.length > 0 && (
              <p className="small" style={{ color: '#c3cdea', marginTop: 14 }}>
                {bn ? 'যোগ করা স্থান' : 'Added stops'}: {addedStops.map((stop) => stop.name).join(' · ')}
                {' — '}{bn ? '“পরিকল্পনা তৈরি করুন” চাপলেই দিন অনুযায়ী বসে যাবে।' : 'they land on their prefecture’s day when you generate the plan.'}
              </p>
            )}
          </div>
        )}

        {plan.length > 0 && (
          <Reveal>
            <div className="grid grid-3" style={{ marginBottom: 26 }}>
              {plan.map((d) => (
                <div key={d.day} className="day-card">
                  <h4>{bn ? 'দিন' : 'Day'} {d.day} — {d.prefecture}</h4>
                  <ul>{d.stops.map((s) => <li key={s}>{s}</li>)}</ul>
                  <p className="small" style={{ marginTop: 10, color: '#c3cdea' }}>🚆 {d.travelNote}</p>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {budget && (
          <Reveal>
            <div className="day-card" style={{ maxWidth: 640 }}>
              <h4>💴 {bn ? 'আনুমানিক বাজেট' : 'Estimated budget'} · {days} {bn ? 'দিন' : 'days'} · {travellers} {bn ? 'জন' : 'traveller(s)'}</h4>
              <table className="budget-table"><tbody>
                <tr><td>{bn ? 'থাকা ও খাওয়া' : 'Stay & food'} ({bn ? 'প্রতি জন' : 'per person'})</td><td>{yen(budget.stayFood)}</td></tr>
                <tr><td>{bn ? 'যাতায়াত' : 'Transport'} (~{budget.km} km, {bn ? 'প্রতি জন' : 'per person'})</td><td>{yen(budget.transport)}</td></tr>
                <tr><td>{bn ? 'ঘোরাঘুরি ও টিকিট' : 'Activities & tickets'} ({bn ? 'প্রতি জন' : 'per person'})</td><td>{yen(budget.activities)}</td></tr>
                <tr><td>{bn ? 'মোট প্রতি জন' : 'Total per person'}</td><td>{yen(budget.perPerson)}</td></tr>
                <tr className="total"><td>{bn ? 'সর্বমোট' : 'Grand total'} ({travellers} {bn ? 'জন' : 'people'})</td><td>{yen(budget.total)}</td></tr>
              </tbody></table>
              <p className="small" style={{ color: '#c3cdea', marginTop: 10 }}>
                {bn ? 'সব অঙ্ক আনুমানিক — ভাড়া ও দাম যাত্রার আগে যাচাই করুন।' : 'All figures are estimates — check fares and prices before you travel.'}
              </p>
            </div>
          </Reveal>
        )}

        {saved.length > 0 && (
          <div style={{ marginTop: 34 }}>
            <h3 style={{ color: '#fff', marginBottom: 14 }}>{bn ? 'সেভ করা ট্রিপ' : 'Saved trips'}</h3>
            <div className="grid grid-3">
              {saved.map((s, i) => {
                const stops = s.stops ?? s.prefectures ?? [];
                const budgetYen = s.budgetYen ?? s.totalYen;
                const planStyle = s.style
                  ?? (s.plan && typeof s.plan === 'object'
                    ? (s.plan as { style?: string }).style
                    : undefined);
                return (
                  <div key={String(s.id ?? i)} className="day-card">
                    <h4>{s.title ?? s.name ?? stops.join(' · ')}</h4>
                    {stops.length > 0 && (
                      <p className="small" style={{ color: '#c3cdea' }}>{stops.join(' → ')}</p>
                    )}
                    <p className="small" style={{ color: '#c3cdea' }}>
                      {s.days ?? '—'} {bn ? 'দিন' : 'days'} · {s.travellers ?? 1} {bn ? 'জন' : 'traveller(s)'}
                      {planStyle ? ` · ${planStyle}` : ''}
                      {budgetYen ? ` · ${yen(budgetYen)}` : ''}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
