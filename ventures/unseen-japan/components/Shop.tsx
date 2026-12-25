'use client';
import React, { useMemo, useState } from 'react';
import { REGIONS } from '@/src/data/prefectures';
import { PHOTOS } from '@/src/data/photos';
import { postJson, isApiOk, SectionHead, Reveal, Modal, yen, type Lang, type Photo } from './shared';
import SiteImage from './SiteImage';
import {
  clientImageSlug, firstKeyImage, useHubImages, type ImageMap,
} from './images-client';

const REGION_LIST = REGIONS as unknown as string[];
const PHOTO_LIST = PHOTOS as unknown as Photo[];

interface Product { id: string; name: string; desc: string; priceYen: number; image: string; badge: string; region?: string; }
interface CartLine { product: Product; qty: number; }

function buildProducts(): Product[] {
  const img = (i: number): string => PHOTO_LIST[i % Math.max(1, PHOTO_LIST.length)]?.url ?? '';
  const regionMaps = REGION_LIST.slice(0, 6).map((r, i) => ({
    id: `map-${r.toLowerCase().replace(/[^a-z]+/g, '-')}`,
    name: `${r} Illustrated Map`,
    desc: `Hand-drawn style wall map of ${r} — prefectures, hidden gems and rail lines on washi-toned paper.`,
    priceYen: 2400 + i * 150,
    image: img(i),
    badge: r,
    region: r,
  }));
  return [
    {
      id: 'map-japan-complete', name: 'Unseen Japan — Complete 47 Prefecture Map',
      desc: 'The full archipelago on one sheet: all 47 prefectures, regions, famous foods and rail routes.',
      priceYen: 4800, image: img(6), badge: 'Bestseller',
    },
    ...regionMaps,
    {
      id: 'map-bundle-all', name: 'The Full Map Bundle',
      desc: `Complete Japan map plus regional sheets for ${regionMaps.length} of ${REGION_LIST.length} regions (${regionMaps.map((r) => r.region).join(', ')}), with a prefecture stamp checklist card.`,
      priceYen: 9800, image: img(7), badge: 'Bundle',
    },
  ].slice(0, 8);
}

export default function Shop({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const products = useMemo(buildProducts, []);
  const images: ImageMap = useHubImages(true, ['hub:shop-', 'hub:region-', 'hub:hub-index-hero']);
  const productImage = (p: Product) => firstKeyImage(images, [
    `hub:shop-${clientImageSlug(p.id)}`,
    ...(p.region ? [`hub:region-${clientImageSlug(p.region)}-hero`] : []),
    'hub:hub-index-hero',
  ]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', email: '' });
  const [done, setDone] = useState(false);
  const [doneDurable, setDoneDurable] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [orderError, setOrderError] = useState('');

  const count = cart.reduce((s, l) => s + l.qty, 0);
  const total = cart.reduce((s, l) => s + l.qty * l.product.priceYen, 0);

  const add = (p: Product) => setCart((c) => {
    const found = c.find((l) => l.product.id === p.id);
    return found ? c.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + 1 } : l)) : [...c, { product: p, qty: 1 }];
  });
  const setQty = (id: string, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((l) => l.product.id !== id) : c.map((l) => (l.product.id === id ? { ...l, qty } : l))));

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setOrderError('');
    // API contract: items are { id, title, qty, priceYen }.
    const res = await postJson<{ ok?: boolean; durable?: boolean }>('/api/orders', {
      items: cart.map((l) => ({ id: l.product.id, title: l.product.name, qty: l.qty, priceYen: l.product.priceYen })),
      name: form.name, email: form.email, totalYen: total,
    });
    setBusy(false);
    if (isApiOk(res)) {
      setDoneDurable(res?.durable ?? null); setDone(true); setCart([]);
    } else {
      // Keep the cart intact so the enquiry can be retried.
      setOrderError(bn
        ? 'জিজ্ঞাসা পাঠানো যায়নি — কার্ট অপরিবর্তিত আছে, আবার চেষ্টা করুন।'
        : 'Could not send the enquiry — your cart is unchanged, please try again.');
    }
  };

  return (
    <section className="section" id="shop">
      <div className="wrap">
        <SectionHead no="08" eyebrow={bn ? 'দেয়ালে জাপান' : 'Japan on your wall'}
          title={bn ? 'ম্যাপ বান্ডল শপ' : 'Map Bundle Shop'}
          sub={bn ? 'চিত্রিত মানচিত্রের সংগ্রহ। অর্ডারটি একটি জিজ্ঞাসা হিসেবে পাঠানো হয় — কোনো পেমেন্ট নেওয়া হয় না, আমরা ইমেইলে যোগাযোগ করব।'
                  : 'Our illustrated map collection. Checkout sends an order enquiry — no payment is taken here; we reply by email.'} />
        <div className="toolbar">
          <span className="muted small">{products.length} {bn ? 'টি মানচিত্র' : 'maps'}</span>
          <span className="grow" />
          <button type="button" className="btn btn-sm" onClick={() => setDrawer(true)}>
            🛒 {bn ? 'কার্ট' : 'Cart'} ({count}){total ? ` · ${yen(total)}` : ''}
          </button>
        </div>
        <div className="grid grid-4">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 50}>
              <article className="card">
                <SiteImage
                  image={productImage(p)}
                  alt={p.name}
                  lang={lang}
                  ratio="4-3"
                  fallbackLabel={p.name}
                  fallbackMark="🗾"
                />
                <div className="card-body">
                  <span className="tag">🗾 {p.badge}</span>
                  <h3 style={{ margin: '9px 0 4px', fontSize: '1.12rem' }}>{p.name}</h3>
                  <p className="small muted">{p.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                    <span className="price">{yen(p.priceYen)}</span>
                    <button type="button" className="btn btn-sm" onClick={() => add(p)}>
                      {bn ? 'কার্টে যোগ' : 'Add to cart'}
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {drawer && (
        <>
          <div className="modal-backdrop" style={{ placeItems: 'stretch end', padding: 0 }} onClick={() => setDrawer(false)} />
          <aside className="cart-drawer" aria-label="Shopping cart">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.4rem' }}>🛒 {bn ? 'আপনার কার্ট' : 'Your cart'}</h3>
              <button className="icon-btn" onClick={() => setDrawer(false)} aria-label="Close cart">✕</button>
            </div>
            {cart.length === 0 ? (
              <div className="empty" style={{ marginTop: 22 }}>{bn ? 'কার্ট খালি — একটি মানচিত্র যোগ করুন।' : 'Your cart is empty — add a map.'}</div>
            ) : (
              <>
                {cart.map((l) => (
                  <div key={l.product.id} className="cart-item">
                    <div>
                      <b className="small">{l.product.name}</b>
                      <div className="muted small">{yen(l.product.priceYen)} × {l.qty}</div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
                        <button type="button" className="qty-btn" onClick={() => setQty(l.product.id, l.qty - 1)} aria-label="Decrease">−</button>
                        <b>{l.qty}</b>
                        <button type="button" className="qty-btn" onClick={() => setQty(l.product.id, l.qty + 1)} aria-label="Increase">+</button>
                      </div>
                    </div>
                    <b>{yen(l.qty * l.product.priceYen)}</b>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', margin: '18px 0', fontSize: '1.15rem' }}>
                  <span>{bn ? 'মোট' : 'Total'}</span><b className="price">{yen(total)}</b>
                </div>
                <button type="button" className="btn" style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => { setDrawer(false); setDone(false); setOrderError(''); setCheckout(true); }}>
                  {bn ? 'অর্ডারের জিজ্ঞাসা পাঠান' : 'Send order enquiry'}
                </button>
                <p className="small muted" style={{ marginTop: 12 }}>
                  {bn ? 'এখানে কোনো পেমেন্ট নেওয়া হয় না।' : 'No payment is taken on this page.'}
                </p>
              </>
            )}
          </aside>
        </>
      )}

      {checkout && (
        <Modal title={bn ? 'অর্ডারের জিজ্ঞাসা' : 'Order enquiry'} onClose={() => setCheckout(false)}>
          {done ? (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <p style={{ fontSize: '2.4rem' }}>✿</p>
              <h3 style={{ margin: '8px 0' }}>{bn ? 'ধন্যবাদ!' : 'Thank you!'}</h3>
              <p className="muted">{doneDurable === false
                ? (bn ? 'এখনকার মতো পাওয়া গেছে — সার্ভারে স্থায়ী সংরক্ষণ এখনো চালু হয়নি, তাই জিজ্ঞাসাটি পরে আমাদের কাছে নাও থাকতে পারে। নিজের কাছে একটি কপি রাখুন।'
                      : 'Received for now — server storage is not configured yet, so this enquiry may not reach us later. Keep your own copy.')
                : (bn ? 'আপনার জিজ্ঞাসা পাঠানো হয়েছে। বিস্তারিত নিয়ে আমরা ইমেইলে যোগাযোগ করব।'
                      : 'Your enquiry has been sent. We will reply by email with the details.')}</p>
              <button type="button" className="btn" style={{ marginTop: 18 }} onClick={() => setCheckout(false)}>
                {bn ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          ) : (
            <form className="form-grid" onSubmit={placeOrder}>
              <p className="muted small">
                {count} {bn ? 'টি আইটেম' : 'item(s)'} · <b>{yen(total)}</b> — {bn ? 'এটি একটি জিজ্ঞাসা, পেমেন্ট নয়।' : 'this is an enquiry, not a payment.'}
              </p>
              <div>
                <label className="lbl" htmlFor="ord-name">{bn ? 'নাম' : 'Name'}</label>
                <input id="ord-name" className="field" required value={form.name} autoComplete="name"
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="lbl" htmlFor="ord-email">Email</label>
                <input id="ord-email" className="field" type="email" required value={form.email} autoComplete="email"
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              {orderError && <p className="notice" role="alert">{orderError}</p>}
              <button className="btn" type="submit" disabled={busy || count === 0}>
                {busy ? '…' : (bn ? 'জিজ্ঞাসা পাঠান' : 'Send enquiry')}
              </button>
            </form>
          )}
        </Modal>
      )}
    </section>
  );
}
