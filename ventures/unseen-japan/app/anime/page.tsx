import CategoryPage, { generateMetadata as categoryMetadata } from '../explore/[category]/page';

/** Thematic hub alias: canonical content lives at /explore/anime-manga. */
export const metadata = categoryMetadata({ params: { category: 'anime-manga' } });

export default function ThematicHubPage() {
  return <CategoryPage params={{ category: 'anime-manga' }} />;
}
