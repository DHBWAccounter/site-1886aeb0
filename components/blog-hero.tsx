"use client";

import { useEffect, useRef } from "react";
import { Archive, Coffee } from "lucide-react";

export function BlogHero() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".blog-hero-animate");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden paw-pattern bg-gradient-to-b from-cream-50 to-white">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-coral-200 rounded-full opacity-40 animate-float" />
      <div className="absolute top-32 right-24 w-20 h-20 bg-coral-100 rounded-full opacity-50 animate-float stagger-2" />
      <div className="absolute bottom-24 left-1/4 w-12 h-12 bg-coral-300 rounded-full opacity-30 animate-float stagger-3" />
      <div className="absolute bottom-32 right-1/3 w-16 h-16 bg-coral-200 rounded-full opacity-40 animate-float stagger-4" />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="blog-hero-animate opacity-0 mb-6">
          <span className="inline-flex items-center gap-2 bg-coral-100 text-coral-600 px-4 py-2 rounded-full text-sm font-semibold">
            <Archive className="w-4 h-4" />
            The Archives
          </span>
        </div>

        <h1 className="blog-hero-animate opacity-0 stagger-1 text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
          Every Meow,{" "}
          <span className="gradient-text">Documented</span>
        </h1>

        <p className="blog-hero-animate opacity-0 stagger-2 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          Welcome to the treasure trove of cat content. Browse through stories, tips, 
          photo diaries, and more. Grab a cup of tea (or catnip tea, if that's your thing) 
          and settle in.
        </p>

        <div className="blog-hero-animate opacity-0 stagger-3 flex items-center justify-center gap-2 text-coral-500">
          <Coffee className="w-5 h-5" />
          <span className="text-sm font-medium">6 posts and counting...</span>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
