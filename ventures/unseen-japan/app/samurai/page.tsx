import CategoryPage, { generateMetadata as categoryMetadata } from '../explore/[category]/page';

/** Thematic hub alias: canonical content lives at /explore/samurai-history. */
export const metadata = categoryMetadata({ params: { category: 'samurai-history' } });

export default function ThematicHubPage() {
  return <CategoryPage params={{ category: 'samurai-history' }} />;
}
