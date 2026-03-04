"use client";

import { useEffect, useRef } from "react";
import { Heart, Sparkles } from "lucide-react";

export function Hero() {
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

    const elements = document.querySelectorAll(".hero-animate");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden paw-pattern">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-coral-200 rounded-full opacity-40 animate-float" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-coral-100 rounded-full opacity-50 animate-float stagger-2" />
      <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-coral-300 rounded-full opacity-30 animate-float stagger-3" />
      <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-coral-200 rounded-full opacity-40 animate-float stagger-4" />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="hero-animate opacity-0 mb-6">
          <span className="inline-flex items-center gap-2 bg-coral-100 text-coral-600 px-4 py-2 rounded-full text-sm font-semibold">
            <Sparkles className="w-4 h-4" />
            Tales from the Litter Box
          </span>
        </div>

        <h1 className="hero-animate opacity-0 stagger-1 text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
          Welcome to the{" "}
          <span className="gradient-text">Kingdom of Whiskers</span>
        </h1>

        <p className="hero-animate opacity-0 stagger-2 text-xl sm:text-2xl text-gray-600 mb-4 font-medium">
          Where Every Day is an Adventure
        </p>
        <p className="hero-animate opacity-0 stagger-2 text-lg text-coral-500 mb-8 italic">
          (and the Floor is Lava)
        </p>

        <p className="hero-animate opacity-0 stagger-3 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Hi, I'm Lena — proud servant to three magnificent felines who let me believe I'm in charge. 
          This blog is my love letter to cat parenthood: the chaos, the cuddles, the 3 AM zoomies, 
          and the inexplicable joy of finding a cat hair in your coffee.
        </p>

        <p className="hero-animate opacity-0 stagger-4 text-base text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
          Whether you're a seasoned cat whisperer or someone who just fell down the YouTube rabbit hole 
          of funny cat videos (we've all been there), you're in the right place. Pull up a chair, grab a treat, 
          and stay awhile. Just don't expect my cats to acknowledge your existence — they're busy.
        </p>

        <div className="hero-animate opacity-0 stagger-5 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#meet-the-cats"
            className="bg-coral-500 hover:bg-coral-600 text-white px-8 py-3 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-coral-500/25 hover:-translate-y-0.5 flex items-center gap-2"
          >
            <Heart className="w-5 h-5" />
            Meet the Cats
          </a>
          <a
            href="#subscribe"
            className="bg-white hover:bg-coral-50 text-coral-600 border-2 border-coral-200 hover:border-coral-300 px-8 py-3 rounded-full font-semibold transition-all"
          >
            Subscribe for Updates
          </a>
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
