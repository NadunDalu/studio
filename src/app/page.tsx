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
        <section className="bg-gradient-to-r from-[#00647e] to-[#009393] text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-8 py-12 md:py-20">
              <div className="md:w-1/2 text-center md:text-left">
                <div className="inline-block bg-white/90 backdrop-blur-sm rounded-xl p-8 md:p-12 shadow-2xl">
                  <p className="text-gray-600 font-medium">High-end products</p>
                  <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
                    Safe Electrical Tools
                  </h1>
                  <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                    for <span className="text-[#009393]">Your life</span>
                  </h2>
                  <Button className="mt-8 bg-gray-800 text-white hover:bg-gray-700">
                    Shop Electric Items <ArrowRight className="ml-2" />
                  </Button>
                </div>
                <div className="flex justify-center md:justify-start gap-2 mt-8">
                    <button className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center bg-white text-[#009393] font-bold">1</button>
                    <button className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">2</button>
                    <button className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">3</button>
                </div>
              </div>
              <div className="md:w-1/2 mt-8 md:mt-0">
                <Image
                  src="https://picsum.photos/600/500"
                  alt="Electrical toolkit"
                  width={600}
                  height={500}
                  className="rounded-lg shadow-xl"
                  data-ai-hint="electric toolkit"
                />
              </div>
            </div>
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
