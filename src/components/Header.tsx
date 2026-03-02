"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/", label: "Projects" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/people", label: "People" },
  { href: "#footer", label: "Contact" },
];

const filters = [
  { href: "/projects/architecture", label: "Architecture" },
  { href: "/projects/interiors", label: "Interiors" },
  { href: "/projects/landscape", label: "Landscape" },
  { href: "/projects/planning", label: "Planning" },
  { href: "/projects/products", label: "Products" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMenuEnter = () => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
    }
    setIsMenuOpen(true);
  };

  const handleMenuLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setIsMenuOpen(false);
    }, 200);
  };

  // Initial load animation: black screen → white bar → BIG logo
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLogo(true);
    }, 800); // Animation completes after 800ms

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Initial black screen animation */}
      <div
        className={`fixed inset-0 bg-black z-[100] flex items-center justify-center transition-all duration-500 ${
          showLogo ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="text-white text-6xl font-bold tracking-wider animate-pulse">
          BIG
        </div>
      </div>

      {/* Main header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white">
        {/* Top bar with logo and hamburger */}
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo / Hamburger */}
          <button
            onMouseEnter={handleMenuEnter}
            onMouseLeave={handleMenuLeave}
            className="group relative w-12 h-12 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menu"
          >
            {isMenuOpen ? (
              // Hamburger stripes
              <>
                <span className="w-8 h-0.5 bg-black transition-all" />
                <span className="w-8 h-0.5 bg-black transition-all" />
                <span className="w-8 h-0.5 bg-black transition-all" />
              </>
            ) : (
              // BIG logo
              <span className="text-2xl font-bold tracking-tight">BIG</span>
            )}
          </button>

          {/* Filter navigation - center */}
          <nav className="hidden lg:flex items-center gap-8">
            {filters.map((filter) => (
              <Link
                key={filter.href}
                href={filter.href}
                className={`text-sm uppercase tracking-wider transition-opacity hover:opacity-50 ${
                  pathname === filter.href ? "font-semibold" : ""
                }`}
              >
                {filter.label}
              </Link>
            ))}
          </nav>

          {/* Search and Sign In - right */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-sm hover:opacity-50 transition-opacity"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <span className="text-sm text-gray-500 uppercase tracking-wider">France</span>
            <Link href="/signin" className="text-sm hover:opacity-50 transition-opacity">
              Sign in
            </Link>
          </div>
        </div>

        {/* Dropdown menu */}
        <div
          onMouseEnter={handleMenuEnter}
          onMouseLeave={handleMenuLeave}
          className={`absolute top-full left-0 w-64 bg-white border-r border-gray-200 shadow-lg transition-all duration-300 ${
            isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
          }`}
        >
          <nav className="py-8 px-6">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-3 text-sm uppercase tracking-wider hover:opacity-50 transition-opacity"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Search overlay */}
        {searchOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-8">
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full text-2xl border-none outline-none"
              autoFocus
            />
          </div>
        )}
      </header>
    </>
  );
}
