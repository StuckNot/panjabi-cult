import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 lg:px-12 border-t-4 border-concrete-light flex flex-col md:flex-row justify-between items-start md:items-center bg-concrete-dark z-10 relative">
      <Link href="/" className="font-oswald tracking-tighter text-4xl text-off-white mb-8 md:mb-0 uppercase cursor-pointer">
        PANJABI<br />CULT
      </Link>
      
      <div className="flex flex-col md:flex-row md:space-x-12 space-y-4 md:space-y-0 text-concrete-gray font-inter text-xs tracking-widest uppercase font-bold mb-8 md:mb-0">
        <a href="#" className="hover:text-acid-green transition-colors">Instagram</a>
        <a href="/shop/all" className="hover:text-acid-green transition-colors">Lookbook</a>
        <a href="#" className="hover:text-acid-green transition-colors">Terms</a>
      </div>
      
      <div className="font-inter font-bold text-xs text-concrete-gray/50 tracking-widest">
        &copy; {new Date().getFullYear()} STREET SYNDICATE.
      </div>
    </footer>
  );
}
