import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero-section';
import { CategoryBrowsing } from '@/components/category-browsing';
import { FeaturedProducts } from '@/components/featured-products';
import { CuratedCollections } from '@/components/curated-collections';
import { AiRecommendations } from '@/components/ai-recommendations';


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CategoryBrowsing />
        <FeaturedProducts />
        <CuratedCollections />
        <AiRecommendations />
      </main>
      <Footer />
    </div>
  );
}
