"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, NAVIGATION_ITEMS } from "../lib/constants";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-lg shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link 
          href="/" 
          className="group flex items-center space-x-2 transition-transform hover:scale-105"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-visible">
            <div className="text-3xl leading-none text-sky-500 transition-transform group-hover:rotate-12">
              🏞️
            </div>
            <div className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-emerald-400 opacity-0 transition-opacity group-hover:opacity-100"></div>
          </div>
          <span className="text-xl font-bold bg-linear-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent">
            {SITE_CONFIG.name}
          </span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden items-center space-x-1 md:flex">
          {NAVIGATION_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "text-sky-600"
                    : "text-slate-700 hover:text-sky-500"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-sky-500 to-teal-500 rounded-full"></span>
                )}
                {!active && (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-linear-to-r from-sky-500 to-teal-500 rounded-full transition-all duration-300 -translate-x-1/2 group-hover:w-full group-hover:left-0 group-hover:translate-x-0"></span>
                )}
                <span className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                  active 
                    ? "bg-sky-50" 
                    : "bg-transparent group-hover:bg-sky-50/50"
                }`}></span>
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 transition-all hover:bg-slate-200 md:hidden overflow-visible"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <div className="relative h-5 w-5 flex items-center justify-center">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-slate-700 transition-all duration-300 origin-center ${
                isMobileMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            ></span>
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-5 bg-slate-700 transition-all duration-300 -translate-y-1/2 ${
                isMobileMenuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
              }`}
            ></span>
            <span
              className={`absolute left-0 h-0.5 w-5 bg-slate-700 transition-all duration-300 origin-center ${
                isMobileMenuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-4"
              }`}
            ></span>
          </div>
        </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed left-0 right-0 bottom-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          style={{ top: '73px' }}
        ></div>
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed right-0 bottom-0 z-50 w-full max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ top: '73px', height: 'calc(100vh - 73px)' }}
      >
        <div className="flex h-full flex-col overflow-y-auto px-4 py-6">
          <nav className="space-y-2">
            {NAVIGATION_ITEMS.map((item, index) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 ${
                    active
                      ? "bg-linear-to-r from-sky-500 to-teal-500 text-white shadow-lg"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animation: isMobileMenuOpen
                      ? "slideInRight 0.3s ease-out forwards"
                      : "none",
                    opacity: isMobileMenuOpen ? 1 : 0,
                  }}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg transition-all ${
                      active
                        ? "bg-white/20"
                        : "bg-slate-200 group-hover:bg-slate-300"
                    }`}
                  >
                    {index === 0 && "🏠"}
                    {index === 1 && "📝"}
                    {index === 2 && "📍"}
                    {index === 3 && "💡"}
                    {index === 4 && "📧"}
                  </span>
                  <span>{item.label}</span>
                  {active && (
                    <svg
                      className="ml-auto h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Footer */}
          <div className="mt-auto pt-8 pb-4">
            <div className="rounded-xl bg-linear-to-r from-sky-50 to-teal-50 p-4 text-center">
              <p className="text-sm font-medium text-slate-600">
                Khám phá vẻ đẹp Cao Bằng
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Hành trình khám phá non nước hữu tình
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

