import CategoryPage, { generateMetadata as categoryMetadata } from '../explore/[category]/page';

/** Thematic hub alias: canonical content lives at /explore/food. */
export const metadata = categoryMetadata({ params: { category: 'food' } });

export default function ThematicHubPage() {
  return <CategoryPage params={{ category: 'food' }} />;
}
