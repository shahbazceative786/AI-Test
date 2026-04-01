import {
  Hero,
  Stats,
  FeaturedModels,
  LabsGrid,
  ComparisonTable,
  TrendingNews,
  BudgetFilters,
  UseCaseButtons,
  FeatureCards,
  NewsletterForm,
} from '@/components/home';

// Enable ISR - revalidate every hour
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedModels />
      <LabsGrid />
      <BudgetFilters />
      <UseCaseButtons />
      <ComparisonTable />
      <FeatureCards />
      <TrendingNews />
      <NewsletterForm />
    </>
  );
}