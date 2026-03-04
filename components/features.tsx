"use client";

import { Lightbulb, Camera, BookOpen, Package } from "lucide-react";

const features = [
  {
    emoji: "🐱",
    icon: Lightbulb,
    title: "Cat Care Tips That Actually Work",
    description: "Real advice from someone who's learned the hard way. From litter box hacks to introducing a new cat to your home, I share what's worked (and spectacularly failed) in my journey as a cat parent.",
    color: "coral",
  },
  {
    emoji: "📸",
    icon: Camera,
    title: "Photo Diaries",
    description: "Because if I didn't post 47 photos of my cats, do I even exist? Follow along with our daily adventures, from lazy Sunday mornings to the Great Christmas Tree Incident of 2023 (we don't talk about it).",
    color: "amber",
  },
  {
    emoji: "✍️",
    icon: BookOpen,
    title: "Personal Stories",
    description: "The heart of this blog. Tales of love, loss, laughter, and the unique bond between humans and their cats. Some posts will make you laugh until you cry; others might just make you cry. Cats have a way of doing that to us.",
    color: "rose",
  },
  {
    emoji: "🎁",
    icon: Package,
    title: "Product Reviews",
    description: "Honest reviews of cat toys, beds, and gadgets. I'll tell you what's worth your money and what ended up gathering dust while my cats played with the shipping box instead.",
    color: "purple",
  },
];

export function Features() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-cream-50 paw-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            What You'll Find Here
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A little bit of everything, served with a side of cat hair
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-white rounded-2xl p-8 soft-shadow hover-lift border border-coral-100 hover:border-coral-200 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-coral-50 rounded-2xl flex items-center justify-center group-hover:bg-coral-100 transition-colors">
                      <span className="text-2xl">{feature.emoji}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-coral-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
