"use client";

import React, { useEffect, useState } from "react";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSticky
          ? "bg-luxury-white shadow-luxury border-b border-luxury-gold/10"
          : "bg-luxury-white/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-center">
          <span className="text-2xl sm:text-3xl font-serif font-bold tracking-wide">
            <span className="text-accent-red">payal</span>
            <span className="text-luxury-black">.com</span>
          </span>
        </div>
      </div>
    </header>
  );
}
