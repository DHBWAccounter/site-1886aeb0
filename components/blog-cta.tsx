"use client";

import { useState } from "react";
import { Mail, Heart, Sparkles, CheckCircle } from "lucide-react";

export function BlogCTA() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-coral-500 to-coral-600 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Never Miss a Post
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Join 2,847 Cat Lovers
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Get weekly updates delivered to your inbox. New posts every Sunday 
            (unless the cats are being particularly demanding).
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 soft-shadow max-w-2xl mx-auto">
          {isSubmitted ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">You're subscribed!</h3>
              <p className="text-gray-600">
                Sir Fluffington III promises not to sell your email to shady corporations. He has standards. 🐱
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="blog-email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="blog-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-coral-100 rounded-xl focus:border-coral-400 focus:ring-4 focus:ring-coral-100 outline-none transition-all"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-coral-500 hover:bg-coral-600 text-white py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-coral-500/25 flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5" />
                Subscribe Here — It's Free!
              </button>
              <p className="text-xs text-gray-500 text-center">
                No spam, unsubscribe anytime. Sir Fluffington III has standards.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
