import CategoryPage, { generateMetadata as categoryMetadata } from '../explore/[category]/page';

/** Thematic hub alias: canonical content lives at /explore/festival. */
export const metadata = categoryMetadata({ params: { category: 'festival' } });

export default function ThematicHubPage() {
  return <CategoryPage params={{ category: 'festival' }} />;
}
