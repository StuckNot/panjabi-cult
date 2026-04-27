import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProductBySlug, mockProducts } from "../../../lib/data";
import { ProductActions } from "../../../components/product-actions";

export async function generateStaticParams() {
  return mockProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Not Found | PANJABI CULT" };
  return {
    title: `${product.title} | PANJABI CULT`,
    description: product.description,
  };
}

export default async function PDPPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-concrete-dark text-off-white">
      <div className="px-6 lg:px-12 pt-32 pb-24">

        {/* Back navigation */}
        <Link
          href="/shop/all"
          className="inline-flex items-center space-x-2 font-inter text-xs text-concrete-gray hover:text-acid-green transition-colors uppercase tracking-widest font-bold mb-12 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Vault</span>
        </Link>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* LEFT: Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-concrete-light overflow-hidden">
              <Image
                src={product.imageSrc}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-4 border-r-4 border-acid-green pointer-events-none" />
              <div className="absolute -top-3 -left-3 w-12 h-12 border-t-4 border-l-4 border-acid-green pointer-events-none" />
            </div>

            {product.galleryUrls.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.galleryUrls.map((url, i) => (
                  <div key={i} className="relative aspect-square bg-concrete-light overflow-hidden">
                    <Image src={url} alt={`${product.title} view ${i + 1}`} fill sizes="25vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Product Info + Actions */}
          <div className="flex flex-col justify-start lg:pt-8">
            {/* Collection badge */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-[2px] w-10 bg-acid-green" />
              <p className="font-inter text-xs text-acid-green uppercase tracking-widest font-bold">
                The Syndicate Drop
              </p>
            </div>

            <h1 className="font-oswald text-5xl md:text-7xl uppercase leading-[0.9] text-off-white mb-2">
              {product.title}
            </h1>

            <p className="font-inter text-xs text-concrete-gray tracking-widest uppercase font-bold mb-8">
              SKU: {product.sku}
            </p>

            <div className="flex items-center space-x-4 mb-10">
              <p className="font-oswald text-4xl text-off-white">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
              <span className={`font-inter text-xs font-bold uppercase tracking-widest px-3 py-1 ${
                product.stock_status === "in_stock"
                  ? "bg-acid-green text-concrete-dark"
                  : "bg-blood-red text-off-white"
              }`}>
                {product.stock_status === "in_stock" ? "In Stock" : product.stock_status === "preorder" ? "Preorder" : "Sold Out"}
              </span>
            </div>

            <p className="font-inter text-sm text-concrete-gray leading-relaxed mb-10 max-w-md uppercase tracking-wider">
              {product.description}
            </p>

            {/* Client-side interactive portion */}
            <ProductActions product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
