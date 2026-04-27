import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/commerce";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-40 text-center">
        <p className="font-oswald text-5xl text-concrete-gray uppercase">The Vault Is Empty.</p>
        <p className="font-inter text-concrete-gray/60 text-sm tracking-widest uppercase mt-4">This drop has sold out.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
      {products.map((product) => (
        <Link href={`/product/${product.slug}`} key={product.id} className="group cursor-pointer flex flex-col">
          {/* Image Block */}
          <div className="relative w-full aspect-[3/4] bg-concrete-light overflow-hidden mb-5">
            <div className="absolute inset-0">
              <Image
                src={product.imageSrc}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>

            {/* Status tag */}
            {product.stock_status === "out_of_stock" && (
              <div className="absolute top-0 left-0 w-full h-full bg-concrete-dark/60 flex items-center justify-center">
                <span className="font-oswald text-2xl text-off-white uppercase tracking-widest">Sold Out</span>
              </div>
            )}
            {product.stock_status === "preorder" && (
              <div className="absolute top-4 left-4 bg-blood-red text-off-white px-3 py-1 font-inter font-bold text-xs uppercase tracking-widest">
                Preorder
              </div>
            )}

            {/* Hover overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-concrete-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end pb-4 px-4">
              <span className="font-inter text-xs font-bold uppercase tracking-widest text-acid-green">Quick View →</span>
            </div>
          </div>

          {/* Text Block */}
          <div className="border-l-2 border-concrete-light group-hover:border-acid-green transition-colors pl-4">
            <p className="font-inter text-[10px] text-concrete-gray uppercase tracking-widest font-bold mb-1">{product.sku}</p>
            <h3 className="font-oswald text-2xl uppercase text-off-white group-hover:text-acid-green transition-colors leading-tight">
              {product.title}
            </h3>
            <p className="font-inter text-sm font-bold text-off-white mt-2">₹{product.price.toLocaleString("en-IN")}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
