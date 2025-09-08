import Link from 'next/link';
import { Zap } from 'lucide-react';

export function Footer() {
  const brandLogos = [
    { name: 'ORANGE' },
    { name: 'KELANI CABLES' },
    { name: 'PHILIPS' },
  ];

  return (
    <footer className="bg-muted/50">
      <div className="container py-12 text-center md:text-left">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="#" className="flex items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">VoltSpark</span>
            </Link>
            <p className="text-muted-foreground text-sm">Powering Your World with Quality Electricals.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">FAQ</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Lighting & Bulbs</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Wires & Cables</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Switches & Sockets</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Circuit Breakers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>123 Spark Street, Electro City</li>
              <li>contact@voltspark.com</li>
              <li>+1 (234) 567-890</li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <h4 className="text-center font-semibold mb-6">Our Trusted Brands</h4>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {brandLogos.map(brand => (
              <span key={brand.name} className="text-lg font-semibold text-muted-foreground tracking-wider grayscale opacity-70">
                {brand.name}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t mt-12 pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} VoltSpark. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
