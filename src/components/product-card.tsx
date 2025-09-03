import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  aiHint?: string;
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-shadow duration-300 hover:shadow-xl rounded-lg">
        <div className="aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
            data-ai-hint={product.aiHint}
          />
        </div>
      <div className="p-4 flex flex-col flex-grow">
        <Badge variant="outline" className="mb-2 w-fit">{product.category}</Badge>
        <h3 className="text-lg font-semibold leading-tight flex-grow mb-2">
          {product.name}
        </h3>
        <div className="flex justify-between items-center mt-auto">
            <p className="text-2xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </p>
            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add
            </Button>
        </div>
      </div>
    </Card>
  );
}
