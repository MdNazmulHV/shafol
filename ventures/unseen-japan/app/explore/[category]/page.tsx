import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ALL_CATEGORIES, ALL_REGIONS, breadcrumbJsonLd, categoryFromSlug,
  categorySlug, categoryUrl, countBy, hubUrl, itemListJsonLd, jsonLdScript,
  placesInCategory, prefectureUrl, regionUrl, topPlaces, truncate, type Crumb,
} from '@/src/lib/hub';
import { CATEGORY_COPY } from '@/components/hub/copy';
import { categoryHeroImage, ogImages } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import PlaceGrid from '@/components/hub/PlaceGrid';
import CollectionBody from '@/components/hub/CollectionBody';
import type { PlaceGroup } from '@/components/hub/PlaceLinkIndex';

export function generateStaticParams(): Array<{ category: string }> {
  return ALL_CATEGORIES.map((category) => ({ category: categorySlug(category) }));
}

export function generateMetadata(
  { params }: { params: { category: string } },
): Metadata {
  const category = categoryFromSlug(params.category);
  if (!category) return { title: 'Category not found — Unseen Japan' };
  const places = placesInCategory(category);
  const title = `${category} places in Japan — ${places.length} to explore | Unseen Japan`;
  const description = truncate(CATEGORY_COPY[category] ?? '');
  return {
    title,
    description,
    alternates: { canonical: categoryUrl(category) },
    openGraph: {
      title, description, url: categoryUrl(category),
      type: 'website', siteName: 'Unseen Japan',
      images: ogImages(categoryHeroImage(category)),
    },
  };
}

export default function CategoryPage(
  { params }: { params: { category: string } },
) {
  const category = categoryFromSlug(params.category);
  if (!category) notFound();
  const places = placesInCategory(category);
  const byRegion = countBy(places, (p) => [p.region]);
  const byPrefecture = countBy(places, (p) => [p.prefecture])
    .filter(({ key }) => key !== 'Nationwide')
    .slice(0, 12);

  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Explore', href: hubUrl('#explore') },
    { label: category },
  ];

  const allGroups: PlaceGroup[] = ALL_REGIONS.map((region) => ({
    title: region,
    href: regionUrl(region),
    places: places.filter((p) => p.region === region),
  }));

  const jsonLd = {
    '@graph': [
      itemListJsonLd(
        `${category} places in Japan`, topPlaces(places, 20), categoryUrl(category),
      ),
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <HubShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <HubHero
        eyebrow={`Explore · ${places.length} places`}
        title={`${category} Japan`}
        sub={CATEGORY_COPY[category]}
        crumbs={crumbs}
        image={categoryHeroImage(category)}
        imageAlt={`${category} Japan`}
      >
        <div className="chip-row hub-hero-chips">
          {byRegion.map(({ key, count }) => (
            <a key={key} className="chip hub-chip-dark" href={regionUrl(key)}>
              {key} · {count}
            </a>
          ))}
        </div>
      </HubHero>
      <CollectionBody
        places={places}
        scopeLabel={`for ${category.toLowerCase()}`}
        allGroups={allGroups}
        hideFood={category === 'Food'}
        hideFestival={category === 'Festival'}
      >
        <HubSection
          no="§"
          eyebrow="Where it concentrates"
          title={`${category} by prefecture`}
          sub="The prefectures holding the most of these places — each one opens its full prefecture guide."
        >
          <div className="chip-row">
            {byPrefecture.map(({ key, count }) => (
              <a key={key} className="chip" href={prefectureUrl(key)}>
                {key} · {count}
              </a>
            ))}
          </div>
          <h3 style={{ margin: '34px 0 16px', fontSize: '1.35rem' }}>
            Best of each region
          </h3>
          <PlaceGrid
            places={ALL_REGIONS.flatMap((region) =>
              topPlaces(places.filter((p) => p.region === region), 1))}
            columns={4}
          />
        </HubSection>
      </CollectionBody>
    </HubShell>
  );
}
