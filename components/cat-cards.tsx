"use client";

import { Crown, Star, Sparkles } from "lucide-react";

const cats = [
  {
    name: "Sir Fluffington III",
    nickname: "Fluffy to his friends (which he doesn't have)",
    breed: "Maine Coon",
    age: "7 years old",
    description: "The undisputed king of the household. Sir Fluffington III is a 7-year-old Maine Coon with a heart of gold and a judging stare that could wither a houseplant. He enjoys long naps in sunbeams, knocking pens off tables, and screaming at 5 AM for breakfast.",
    hobbies: ["Long naps in sunbeams", "Knocking pens off tables", "5 AM breakfast demands"],
    icon: Crown,
    color: "coral",
    gradient: "from-coral-400 to-coral-500",
  },
  {
    name: "Mochi",
    nickname: "The resident diva",
    breed: "Tuxedo Cat",
    age: "4 years old",
    description: "Mochi is a 4-year-old tuxedo cat who believes she's the main character in everyone's story. She's not wrong. With her impeccable fashion sense (natural tuxedo, obviously) and her talent for photobombing every Zoom call, Mochi has earned her title as the blog's resident diva. She tolerates cuddles on her terms only.",
    hobbies: ["Photobombing Zoom calls", "Being the main character", "Conditional cuddles"],
    icon: Star,
    color: "gray",
    gradient: "from-gray-600 to-gray-700",
  },
  {
    name: "Biscuit",
    nickname: "Zero brain cells, infinite heart",
    breed: "Orange Tabby",
    age: "2 years old",
    description: "The baby of the family at 2 years old, Biscuit is an orange tabby with zero brain cells and infinite heart. He's never met a cardboard box he didn't love or a curtain he didn't try to climb. His hobbies include chasing invisible bugs, getting stuck in places he shouldn't be, and looking profoundly confused at his own reflection.",
    hobbies: ["Chasing invisible bugs", "Getting stuck places", "Confused by reflections"],
    icon: Sparkles,
    color: "amber",
    gradient: "from-amber-400 to-orange-500",
  },
];

export function CatCards() {
  return (
    <section id="meet-the-cats" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Meet the Furry Overlords
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The three magnificent felines who run this household (and my life)
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cats.map((cat, index) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.name}
                className={`group bg-white rounded-3xl p-8 soft-shadow hover-lift border-2 border-coral-50 hover:border-coral-200 transition-all animate-fade-in-up stagger-${index + 1}`}
                style={{ opacity: 0, animationFillMode: "forwards" }}
              >
                {/* Avatar placeholder */}
                <div className="relative mb-6">
                  <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-lg`}>
                    <IconComponent className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md">
                    <span className="text-sm font-semibold text-gray-600">{cat.age}</span>
                  </div>
                </div>

                {/* Name and details */}
                <div className="text-center mb-4">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{cat.name}</h3>
                  <p className="text-sm text-coral-500 font-medium">{cat.nickname}</p>
                  <p className="text-sm text-gray-500 mt-1">{cat.breed}</p>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {cat.description}
                </p>

                {/* Hobbies */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Hobbies</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.hobbies.map((hobby) => (
                      <span
                        key={hobby}
                        className="bg-coral-50 text-coral-600 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {hobby}
                      </span>
                    ))}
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
