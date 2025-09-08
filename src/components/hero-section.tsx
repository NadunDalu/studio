import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
    return (
        <section className="relative bg-gradient-to-r from-[#00647e] to-[#009393] text-white overflow-hidden">
            <div className="container mx-auto px-4 lg:px-8 py-16 md:py-24">
                <div className="relative flex flex-col lg:flex-row items-center justify-center">
                    <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 md:p-12 lg:w-4/5 w-full text-center lg:text-left">
                        <p className="text-gray-600 font-medium">High-end products</p>
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
                        Safe Electrical Tools
                        </h1>
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                        for <span className="text-[#009393]">Your life</span>
                        </h2>
                        <Button className="mt-8 bg-gray-800 text-white hover:bg-gray-700 mx-auto lg:mx-0">
                        Shop Electric Items <ArrowRight className="ml-2" />
                        </Button>
                    </div>
                    <div className="relative z-20 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-0 mt-8 lg:mt-0 w-full lg:w-3/5">
                        <Image
                        src="https://picsum.photos/800/600"
                        alt="Electrical toolkit"
                        width={800}
                        height={600}
                        className="rounded-lg shadow-xl"
                        data-ai-hint="electric toolkit"
                        />
                    </div>
                </div>
                <div className="flex justify-center lg:justify-start gap-2 mt-12">
                    <button className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center bg-white text-[#009393] font-bold text-sm">1</button>
                    <button className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-sm">2</button>
                    <button className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-sm">3</button>
                </div>
            </div>
        </section>
    );
}
