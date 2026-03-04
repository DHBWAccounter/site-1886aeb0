"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Cat } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream-50/80 backdrop-blur-md border-b border-coral-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Cat className="w-8 h-8 text-coral-500 group-hover:text-coral-600 transition-colors" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-coral-400 rounded-full animate-paw" />
            </div>
            <span className="font-bold text-xl text-gray-800 group-hover:text-coral-600 transition-colors">
              Lena's Cat Blog
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/blog"
              className="text-gray-600 hover:text-coral-500 transition-colors font-medium"
            >
              Blog
            </Link>
            <a
              href="https://instagram.com/lenascatblog"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-coral-500 transition-colors font-medium"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com/@lenascatblog"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-coral-500 transition-colors font-medium"
            >
              TikTok
            </a>
            <Link
              href="/blog"
              className="bg-coral-500 hover:bg-coral-600 text-white px-5 py-2 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-coral-500/25"
            >
              Subscribe
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-coral-500 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-coral-100 animate-fade-in-up">
            <div className="flex flex-col gap-4">
              <Link
                href="/blog"
                className="text-gray-600 hover:text-coral-500 transition-colors font-medium px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <a
                href="https://instagram.com/lenascatblog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-coral-500 transition-colors font-medium px-2 py-1"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com/@lenascatblog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-coral-500 transition-colors font-medium px-2 py-1"
              >
                TikTok
              </a>
              <Link
                href="/blog"
                className="bg-coral-500 hover:bg-coral-600 text-white px-5 py-2 rounded-full font-semibold transition-all text-center mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Subscribe
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
