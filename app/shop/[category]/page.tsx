import React from "react";
import { getProductsByCategory, mockCategories } from "../../../lib/data";
import { CategoryNav } from "../../../components/category-nav";
import { ProductGrid } from "../../../components/product-grid";

export async function generateStaticParams() {
  return mockCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = mockCategories.find((c) => c.slug === category);
  return {
    title: `${cat?.name ?? "Shop"} | PANJABI CULT`,
    description: `Browse the ${cat?.name ?? "full"} collection from the underground vault.`,
  };
}

export default async function PLPPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const products = await getProductsByCategory(category);
  const cat = mockCategories.find((c) => c.slug === category);

  return (
    <div className="min-h-screen bg-concrete-dark text-off-white">
      <CategoryNav activeCategorySlug={category} />

      <div className="px-6 lg:px-12 pt-12 pb-32">
        {/* Section header */}
        <div className="flex items-end justify-between mb-16 border-b border-concrete-light pb-6 pt-12">
          <div>
            <p className="font-inter text-xs text-acid-green tracking-widest uppercase font-bold mb-2">
              The Vault
            </p>
            <h1 className="font-oswald text-5xl md:text-7xl text-off-white uppercase tracking-tight">
              {cat?.name ?? "All Apparel"}
            </h1>
          </div>
          <p className="font-inter text-concrete-gray text-sm font-bold uppercase tracking-widest">
            {products.length} {products.length === 1 ? "Piece" : "Pieces"}
          </p>
        </div>

        <ProductGrid products={products} />
      </div>
    </div>
  );
}
