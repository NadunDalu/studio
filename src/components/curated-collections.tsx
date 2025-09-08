import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CuratedCollections() {
    return (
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
    );
}
