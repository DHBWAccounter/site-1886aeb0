"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "I laughed, I cried, I immediately adopted another cat",
    author: "Sarah M.",
    title: "self-proclaimed crazy cat lady",
  },
  {
    quote: "Lena's stories about Biscuit remind me so much of my own orange cat. The chaos is universal!",
    author: "Marcus T.",
    title: "owner of one very confused tabby",
  },
  {
    quote: "Finally, a cat blog that doesn't take itself too seriously. The tips are actually helpful too!",
    author: "Jamie K.",
    title: "first-time cat parent",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            What Readers Are Saying
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real words from real cat people (we're all a little crazy here)
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="relative bg-gradient-to-br from-cream-50 to-coral-50 rounded-3xl p-8 soft-shadow hover-lift transition-all"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 bg-coral-500 rounded-full flex items-center justify-center shadow-lg">
                  <Quote className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Quote */}
              <div className="pt-4">
                <p className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-coral-200 pt-4">
                  <p className="font-bold text-gray-800">— {testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.title}</p>
                </div>
              </div>

              {/* Decorative paws */}
              <div className="absolute bottom-4 right-4 opacity-20">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 20c2-2 4-4 4-6s-2-4-4-4-4 2-4 4 2 4 4 6zm-8-2c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm16 0c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm-12 8c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm8 0c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2z" fill="#FF8C69"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
