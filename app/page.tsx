"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Component 1: HeroEditorial
function HeroEditorial() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center px-6 lg:px-12 pt-24 border-b border-concrete-light">
      {/* Left side (Text) */}
      <div className="w-full md:w-1/2 pr-0 md:pr-12 flex flex-col justify-center align-start">
        <div className="flex items-center space-x-4 mb-4">
          <div className="h-[2px] w-12 bg-acid-green"></div>
          <p className="font-inter text-acid-green text-sm tracking-widest uppercase font-bold">Volume III</p>
        </div>
        <h1 className="font-oswald text-7xl md:text-9xl leading-[0.9] text-off-white mb-6 uppercase">
          Street<br />Syndicate
        </h1>
        <p className="font-inter text-lg text-concrete-gray mb-10 max-w-sm uppercase tracking-wider font-semibold">
          Raw. Unfiltered. Authentic. The concrete roots of Panjab.
        </p>
        <div>
          <Link href="/shop/all" className="inline-block">
            <button className="bg-blood-red text-off-white font-oswald text-2xl tracking-wide uppercase px-8 py-4 hover:bg-off-white hover:text-concrete-dark transition-colors flex items-center space-x-4 group border-2 border-blood-red hover:border-off-white cursor-pointer">
              <span>Enter The Vault</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
      
      {/* Right side (Image Placeholder) */}
      <div className="w-full md:w-1/2 mt-16 md:mt-0 relative group cursor-pointer aspect-[4/5] md:aspect-auto md:min-h-[75vh]">
        <div className="bg-concrete-light w-full h-full absolute inset-0">
           <Image 
             src="/images/hero.jpg"
             alt="Street Syndicate Campaign"
             fill
             priority
             sizes="(max-width: 768px) 100vw, 50vw"
             className="object-cover"
           />
        </div>
        {/* Decorative elements */}
        <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-acid-green pointer-events-none z-10"></div>
        <div className="absolute -top-4 -right-4 w-16 h-16 border-t-4 border-r-4 border-acid-green pointer-events-none z-10"></div>
      </div>
    </section>
  );
}

// Component 2: CuratorNote
function CuratorNote() {
  return (
    <section className="py-24 max-w-4xl mx-auto text-center px-6">
      <h2 className="font-oswald text-blood-red text-5xl md:text-7xl leading-none uppercase tracking-tight">
        "NOT A STORE.<br />AN UNDERGROUND LEGACY."
      </h2>
      <p className="mt-6 font-inter text-concrete-gray uppercase tracking-widest font-bold text-sm">
        Built in the streets. Worn by the cult.
      </p>
    </section>
  );
}

// Subcomponent: ProductCard for Grid
function ProductCard({ title, collection, imageSrc, slug, pushDown, pullUp, priority }: { title: string; collection: string; imageSrc: string; slug: string; pushDown?: boolean; pullUp?: boolean; priority?: boolean }) {
  return (
    <Link href={`/product/${slug}`} className={`flex flex-col group cursor-pointer w-full ${pushDown ? 'md:mt-48' : ''} ${pullUp ? 'md:-mt-24' : ''}`}>
      <div className="overflow-hidden w-full bg-concrete-light aspect-[3/4] mb-4 relative">
        <motion.div 
          className="absolute inset-0"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
        >
          <Image 
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={priority}
            className="object-cover"
          />
        </motion.div>
        
        {/* Brutalist overlay tag on hover */}
        <div className="absolute top-4 left-4 bg-acid-green text-concrete-dark px-3 py-1 font-inter font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          View Drop
        </div>
      </div>
      <div className="flex flex-col items-start border-l-2 border-concrete-light pl-4 group-hover:border-acid-green transition-colors">
        <p className="font-inter text-[10px] tracking-widest uppercase text-concrete-gray mb-1 font-bold">{collection}</p>
        <h3 className="font-oswald text-3xl tracking-tight text-off-white group-hover:text-acid-green transition-colors uppercase leading-none">{title}</h3>
      </div>
    </Link>
  );
}

// Component 3: AsymmetricGrid
function AsymmetricGrid() {
  return (
    <section className="px-6 lg:px-12 pb-40" id="drops">
      <div className="flex items-center space-x-4 mb-20 border-b border-concrete-light pb-4">
        <div className="w-4 h-4 bg-blood-red"></div>
        <h2 className="font-oswald text-4xl text-off-white uppercase tracking-tighter">Current Drops</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Card 1: Left aligned, standard */}
        <div className="md:col-start-1 md:col-span-5">
          <ProductCard title="Dragon Flame Wide-Leg" collection="Drop 1: The Syndicate" imageSrc="/images/drop-1.jpg" slug="dragon-flame-wide-leg" />
        </div>
        
        {/* Card 2: Right aligned, pushed down drastically */}
        <div className="md:col-start-8 md:col-span-4">
          <ProductCard title="Fear Of God Heavy Hoodie" collection="Drop 1: The Syndicate" imageSrc="/images/drop-2.jpg" slug="fear-of-god-heavy-hoodie" pushDown />
        </div>
        
        {/* Card 3: Offset left, pulled up to interlock without overlapping col 8 */}
        <div className="md:col-start-2 md:col-span-6">
          <ProductCard title="Youngblood Skull Acid Tee" collection="Limited Release" imageSrc="/images/drop-3.jpg" slug="youngblood-skull-acid-tee" pullUp priority />
        </div>
      </div>
    </section>
  );
}

// Main Landing Page
export default function LandingPage() {
  return (
    <main className="w-full flex-col font-inter relative overflow-x-hidden">
      <HeroEditorial />
      <CuratorNote />
      <AsymmetricGrid />
    </main>
  );
}
