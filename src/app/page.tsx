import Image from 'next/image';
import Link from 'next/link';
import { Lightbulb, Cable, CircuitBoard, Hammer, ShieldCheck, ArrowRight, Bot } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ProductCard, type Product } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RecommendationEngine } from '@/components/recommendation-engine';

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

const categories = [
    { name: 'Lighting & Bulbs', icon: <Lightbulb className="w-10 h-10" />, href: '#' },
    { name: 'Wires & Cables', icon: <Cable className="w-10 h-10" />, href: '#' },
    { name: 'Circuit Breakers', icon: <CircuitBoard className="w-10 h-10" />, href: '#' },
    { name: 'Electrical Tools', icon: <Hammer className="w-10 h-10" />, href: '#' },
    { name: 'Safety Equipment', icon: <ShieldCheck className="w-10 h-10" />, href: '#' },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center">
            <div className="absolute inset-0 bg-primary/20 z-10"/>
            <Image
                src="https://picsum.photos/1600/900"
                alt="Electrical supplies"
                fill
                className="object-cover"
                priority
                data-ai-hint="electrical supplies"
            />
            <div className="relative z-20 container px-4 text-primary-foreground">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter !text-background shadow-lg mb-4">Powering Your World</h1>
                <p className="max-w-2xl mx-auto text-lg md:text-xl !text-background/90 shadow-lg mb-8">
                    Your trusted partner for high-quality electrical components and tools.
                </p>
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </section>

        {/* Category Browsing */}
        <section id="categories" className="py-16 md:py-24 bg-background">
            <div className="container">
                <h2 className="text-3xl font-bold text-center mb-12">Browse By Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
                    {categories.map((category) => (
                        <Link href={category.href} key={category.name} className="block">
                            <Card className="group text-center p-6 flex flex-col items-center justify-center aspect-square transition-all duration-300 hover:bg-primary/5 hover:shadow-lg hover:-translate-y-2">
                                <div className="text-primary mb-4 transition-transform group-hover:scale-110">
                                    {category.icon}
                                </div>
                                <h3 className="font-semibold text-lg">{category.name}</h3>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>

        {/* Featured Products */}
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

        {/* Curated Collections */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Curated Collections</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Link href="#" className="block">
                <Card className="relative overflow-hidden group h-full min-h-[300px] md:min-h-[400px]">
                  <Image src="https://picsum.photos/800/600?random=9" alt="LED Bulbs" fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint="LED bulbs" />
                  <div className="absolute inset-0 bg-black/50" />
                  <CardContent className="relative flex flex-col justify-end h-full p-8 text-background">
                    <h3 className="text-3xl font-bold">LED Bulbs</h3>
                    <p className="mt-2">Energy-efficient and long-lasting lighting solutions.</p>
                    <Button variant="secondary" className="mt-4 w-fit">Explore <ArrowRight className="ml-2 h-4 w-4" /></Button>
                  </CardContent>
                </Card>
              </Link>
              <Link href="#" className="block">
                <Card className="relative overflow-hidden group h-full min-h-[300px] md:min-h-[400px]">
                  <Image src="https://picsum.photos/800/600?random=10" alt="Electrical Essentials" fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint="electrical tools" />
                  <div className="absolute inset-0 bg-black/50" />
                  <CardContent className="relative flex flex-col justify-end h-full p-8 text-background">
                    <h3 className="text-3xl font-bold">Electrical Essentials</h3>
                    <p className="mt-2">All the basic tools and supplies for your projects.</p>
                    <Button variant="secondary" className="mt-4 w-fit">Shop Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* AI Recommendations */}
        <section className="py-16 md:py-24 bg-muted/30 text-center">
            <div className="container">
                 <h2 className="text-3xl font-bold mb-4">Not Sure What You Need?</h2>
                 <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">Let our AI assistant help you find the perfect products based on your activity.</p>
                 <RecommendationEngine />
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
