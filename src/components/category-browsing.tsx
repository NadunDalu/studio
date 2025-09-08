import Link from 'next/link';
import { Lightbulb, Cable, CircuitBoard, Hammer, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/card';

const categories = [
    { name: 'Lighting & Bulbs', icon: <Lightbulb className="w-10 h-10" />, href: '#' },
    { name: 'Wires & Cables', icon: <Cable className="w-10 h-10" />, href: '#' },
    { name: 'Circuit Breakers', icon: <CircuitBoard className="w-10 h-10" />, href: '#' },
    { name: 'Electrical Tools', icon: <Hammer className="w-10 h-10" />, href: '#' },
    { name: 'Safety Equipment', icon: <ShieldCheck className="w-10 h-10" />, href: '#' },
];

export function CategoryBrowsing() {
    return (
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
    );
}
