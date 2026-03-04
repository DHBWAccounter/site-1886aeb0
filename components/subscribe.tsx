"use client";

import { useState } from "react";
import { Mail, Heart, Sparkles, Gift, CheckCircle } from "lucide-react";

const benefits = [
  "Weekly blog updates",
  "Exclusive behind-the-scenes photos",
  "First access to new guides and printables",
  "A virtual head-boop from Mochi (she's contractually obligated)",
];

export function Subscribe() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
    }
  };

  return (
    <section id="subscribe" className="py-20 bg-gradient-to-br from-coral-500 to-coral-600 relative overflow-hidden">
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
            Join the Clowder
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Subscribe for Cuteness Overload
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Get new posts delivered straight to your inbox. No spam, just cats. 
            Well, maybe a little spam — Sir Fluffington III insists on being included in every email.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 soft-shadow">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Benefits */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">What you'll get:</h3>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-coral-100 rounded-full flex items-center justify-center mt-0.5">
                      <CheckCircle className="w-4 h-4 text-coral-500" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Form */}
            <div>
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">You're in!</h3>
                  <p className="text-gray-600">
                    Check your inbox for a welcome email from the cats 🐱
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        id="email"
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
                    Subscribe Now
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    No spam, unsubscribe anytime. We respect your privacy (and your inbox).
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
