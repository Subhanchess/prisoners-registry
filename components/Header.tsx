"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-sm">
              AP
            </div>
            <div>
              <div className="font-bold text-sm leading-tight">
                Azerbaijani Political Prisoners
              </div>
              <div className="text-xs text-slate-400 leading-tight">
                Registry & Documentation
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link
              href="/"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/prisoners"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Prisoners
            </Link>
            <Link
              href="/statistics"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Statistics
            </Link>
            <Link
              href="/about"
              className="text-slate-300 hover:text-white transition-colors"
            >
              About
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded text-slate-300 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 text-sm border-t border-slate-700 pt-3 mt-1">
            <Link href="/" className="text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/prisoners" className="text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>Prisoners</Link>
            <Link href="/statistics" className="text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>Statistics</Link>
            <Link href="/about" className="text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>About</Link>
          </div>
        )}
      </div>
    </header>
  );
}
