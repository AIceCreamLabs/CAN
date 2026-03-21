"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import IntroAnimation from "./IntroAnimation";

const menuItems = [
  { href: "/", label: "Projects" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/people", label: "People" },
  { href: "/contact", label: "Contact" },
];

const filters = [
  { href: "/category/architecture", label: "Architecture" },
  { href: "/category/planning", label: "Planning" },
  { href: "/category/construction", label: "Construction" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [showIntro, setShowIntro] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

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


  return (
    <>
      {/* Intro Animation */}
      {showIntro && (
        <IntroAnimation onFinish={() => setShowIntro(false)} />
      )}

      {/* Main header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-2">
          {/* Logo / Hamburger */}
          <motion.button
            layoutId="can-logo"
            onMouseEnter={() => {
              handleMenuEnter();
              setIsHovering(true);
            }}
            onMouseLeave={() => {
              handleMenuLeave();
              setIsHovering(false);
            }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-20 h-20 bg-[#D62828] flex items-center justify-center p-3"
            aria-label="Menu"
          >
            {isHovering ? (
                  <motion.div
                    className="flex flex-col gap-1.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="w-8 h-0.5 bg-white rounded-full" />
                    <span className="w-8 h-0.5 bg-white rounded-full" />
                    <span className="w-8 h-0.5 bg-white rounded-full" />
                  </motion.div>
                ) : (
                  <div className="flex flex-col justify-between w-full h-full">
                    <div className="flex justify-between items-start">
                      <span className="text-2xl font-semibold text-white leading-none">C</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-2xl font-semibold text-white leading-none">A</span>
                      <span className="text-2xl font-semibold text-white leading-none">N</span>
                    </div>
                  </div>
                )}
          </motion.button>

          {/* Filter navigation */}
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

          {/* Search and Sign In */}
          <div className="flex items-center gap-4 lg:gap-6">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-sm hover:opacity-50 transition-opacity"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <span className="hidden lg:block text-sm text-gray-500 uppercase tracking-wider">France</span>
            <Link href="/signin" className="hidden lg:block text-sm hover:opacity-50 transition-opacity">
              Sign in
            </Link>
          </div>
        </div>

        {/* Dropdown menu — sidebar on desktop, full-screen on mobile */}
        <div
          onMouseEnter={handleMenuEnter}
          onMouseLeave={handleMenuLeave}
          className={`absolute top-full left-0 bg-white border-gray-200 shadow-lg transition-all duration-500
            w-full lg:w-64 lg:border-r
            ${isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"}`}
        >
          <nav className="py-8 px-6">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 text-sm uppercase tracking-wider hover:opacity-50 transition-opacity"
              >
                {item.label}
              </Link>
            ))}
            {/* Show filters inside menu on mobile */}
            <div className="mt-6 pt-6 border-t border-gray-100 lg:hidden">
              {filters.map((filter) => (
                <Link
                  key={filter.href}
                  href={filter.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block py-3 text-sm uppercase tracking-wider hover:opacity-50 transition-opacity ${
                    pathname === filter.href ? "font-semibold" : "text-gray-400"
                  }`}
                >
                  {filter.label}
                </Link>
              ))}
            </div>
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
