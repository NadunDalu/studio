import { ProductCard, type Product } from '@/components/product-card';

const featuredProducts: Product[] = [
    { id: '1', name: 'Philips Smart Wi-Fi LED Bulb', price: 19.99, image: 'https://picsum.photos/400/400?random=1', category: 'Lighting', aiHint: 'smart bulb' },
    { id: '2', name: 'Kelani 1.5mm House Wiring Cable (100m)', price: 85.00, image: 'https://picsum.photos/400/400?random=2', category: 'Cables', aiHint: 'electrical cable' },
    { id: '3', name: 'Orange 4-Gang Extension Socket', price: 25.50, image: 'https://picsum.photos/400/400?random=3', category: 'Sockets', aiHint: 'extension cord' },
    { id: '4', name: 'ABB 20A Circuit Breaker', price: 12.75, image: 'https://picsum.photos/400/400?random=4', category: 'Safety', aiHint: 'circuit breaker' },
    { id: '5', name: 'Pro\'sKit Screwdriver Set (8 pcs)', price: 35.00, image: 'https://picsum.photos/400/400?random=5', category: 'Tools', aiHint: 'screwdriver set' },
    { id: '6', name: 'High-Lumen Industrial Floodlight', price: 120.00, image: 'https://picsum.photos/400/400?random=6', category: 'Lighting', aiHint: 'industrial light' },
    { id: '7', name: 'Coaxial TV Antenna Cable', price: 15.00, image: 'https://picsum.photos/400/400?random=7', category: 'Cables', aiHint: 'coaxial cable' },
    { id: '8', name: 'Heavy-Duty Waterproof Junction Box', price: 9.99, image: 'https://picsum.photos/400/400?random=8', category: 'Safety', aiHint: 'junction box' },
  ];

export function FeaturedProducts() {
    return (
        <section id="products" className="py-16 md:py-24 bg-muted/30">
            <div className="container">
                <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
