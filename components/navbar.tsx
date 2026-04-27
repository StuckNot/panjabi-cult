"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useCart } from "../context/cart-context";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9"></div>;
  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="p-2 rounded-full hover:bg-concrete-light transition-colors text-off-white flex items-center justify-center cursor-pointer"
      aria-label="Toggle Theme"
    >
      {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Navbar() {
  const { totalItems, openCart } = useCart();

  return (
    <nav className="w-full flex justify-between items-center py-6 px-6 lg:px-12 fixed top-0 left-0 right-0 z-50 border-b border-concrete-light bg-concrete-dark/80 backdrop-blur-md">
      <Link href="/" className="font-oswald tracking-tight font-bold text-3xl text-off-white cursor-pointer hover:text-concrete-gray transition-colors">
        PANJABI CULT
      </Link>
      <div className="flex items-center gap-2">
        <div className="flex space-x-6 font-inter text-xs tracking-widest uppercase font-bold text-concrete-gray items-center">
          <Link href="/#drops" className="hover:text-acid-green transition-colors cursor-pointer">Drops</Link>
          <Link href="/shop/all" className="hover:text-acid-green transition-colors cursor-pointer">Apparel</Link>
          <Link href="/journal" className="hover:text-acid-green transition-colors cursor-pointer">Journal</Link>
        </div>
        <ThemeToggle />
        {/* Cart Button */}
        <button
          onClick={openCart}
          className="relative p-2 hover:bg-concrete-light rounded-full transition-colors text-off-white flex items-center justify-center cursor-pointer ml-1"
          aria-label="Open cart"
        >
          <ShoppingBag size={18} />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-acid-green text-concrete-dark font-inter font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center leading-none">
              {totalItems > 9 ? "9+" : totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
