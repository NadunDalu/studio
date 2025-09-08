import { RecommendationEngine } from '@/components/recommendation-engine';

export function AiRecommendations() {
    return (
        <section className="py-16 md:py-24 bg-muted/30 text-center">
            <div className="container">
                 <h2 className="text-3xl font-bold mb-4">Not Sure What You Need?</h2>
                 <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">Let our AI assistant help you find the perfect products based on your activity.</p>
                 <RecommendationEngine />
            </div>
        </section>
    );
}
