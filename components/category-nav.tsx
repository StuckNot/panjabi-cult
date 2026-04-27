import React from "react";
import Link from "next/link";
import { mockCategories } from "../lib/data";

export function CategoryNav({ activeCategorySlug }: { activeCategorySlug: string }) {
  return (
    <div className="w-full border-b border-concrete-light sticky top-[88px] z-40 bg-concrete-dark/90 backdrop-blur-md overflow-x-auto no-scrollbar">
      <div className="flex space-x-12 px-6 lg:px-12 py-4 whitespace-nowrap min-w-max">
        {mockCategories.map((cat) => {
          const isActive = activeCategorySlug === cat.slug;
          return (
            <Link 
              key={cat.id} 
              href={`/shop/${cat.slug}`}
              className={`font-oswald tracking-wide font-bold uppercase transition-colors ${
                isActive ? "text-acid-green" : "text-concrete-gray hover:text-off-white"
              }`}
            >
              {cat.name}
              {isActive && (
                <div className="h-1 w-full bg-acid-green mt-3 absolute bottom-0 left-0"></div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
