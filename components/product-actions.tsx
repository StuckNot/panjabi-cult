"use client";

import React, { useState } from "react";
import { Package } from "lucide-react";
import { useCart } from "../context/cart-context";
import { Product } from "../types/commerce";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export function ProductActions({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    if (!selectedSize) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      imageSrc: product.imageSrc,
      price: product.price,
      sku: product.sku,
      size: selectedSize,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="flex flex-col">
      {/* Size Selector */}
      <div className="mb-10">
        <p className="font-inter text-xs uppercase tracking-widest font-bold text-concrete-gray mb-4">
          Select Size {!selectedSize && <span className="text-blood-red">*</span>}
        </p>
        <div className="grid grid-cols-6 gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-3 border-2 font-oswald text-sm uppercase transition-all cursor-pointer ${
                selectedSize === size
                  ? "border-acid-green text-acid-green bg-acid-green/10"
                  : "border-concrete-light text-off-white hover:border-concrete-gray"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        {!selectedSize && (
          <p className="font-inter text-xs text-concrete-gray/60 mt-2 uppercase tracking-widest">
            Please select a size to continue.
          </p>
        )}
      </div>

      {/* CTAs */}
      <div className="flex flex-col space-y-3">
        <button
          onClick={handleAddToCart}
          disabled={!selectedSize || product.stock_status === "out_of_stock"}
          className={`w-full font-oswald text-xl uppercase tracking-wider py-5 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            added
              ? "bg-concrete-light text-acid-green"
              : "bg-acid-green text-concrete-dark hover:bg-off-white"
          }`}
        >
          {added ? "✓ Added to Vault" : product.stock_status === "preorder" ? "Reserve Your Piece" : "Add to Vault"}
        </button>
      </div>

      {/* Shipping note */}
      <div className="flex items-start space-x-3 mt-8 pt-8 border-t border-concrete-light">
        <Package size={16} className="text-concrete-gray mt-0.5 shrink-0" />
        <p className="font-inter text-xs text-concrete-gray uppercase tracking-widest leading-relaxed">
          Ships in 5–7 business days. All drops are limited runs. No restocks guaranteed.
        </p>
      </div>
    </div>
  );
}
