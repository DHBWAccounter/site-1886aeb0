"use client";

import { useEffect, useRef } from "react";
import { Calendar, Tag, ArrowRight } from "lucide-react";

const posts = [
  {
    title: "The Day Biscuit Discovered the Ceiling Fan",
    date: "December 15, 2024",
    category: "Adventures",
    excerpt:
      "It started as a normal Tuesday. The ceiling fan was on. Biscuit was feeling ambitious. What followed was a series of events that I can only describe as \"moderately catastrophic but mostly hilarious.\" Here's the full story of how one orange cat learned that some things are better admired from a distance...",
    color: "coral",
  },
  {
    title: "A Beginner's Guide to Cat-Proofing Your Home (From Someone Who Learned the Hard Way)",
    date: "December 8, 2024",
    category: "Cat Care Tips",
    excerpt:
      "Look, I'm not saying I've lost three plants, one laptop charger, and a small piece of my sanity to my cats. Actually, that's exactly what I'm saying. But over the years, I've developed a system for keeping both my belongings and my cats safe. Here are my hard-won lessons...",
    color: "amber",
  },
  {
    title: "Introducing a New Cat: A Survival Guide",
    date: "November 30, 2024",
    category: "Cat Care Tips",
    excerpt:
      "When I brought Biscuit home as a kitten, Sir Fluffington III looked at me with a mixture of betrayal and disgust that I'll never forget. It took weeks of slow introductions, treats, and strategic bribery before they became the reluctant brothers they are today. Here's how we survived it...",
    color: "rose",
  },
  {
    title: "Photo Diary: Sunday Morning Cuddle Puddle",
    date: "November 22, 2024",
    category: "Photo Diaries",
    excerpt:
      "Some mornings, the stars align. The cats actually tolerate each other's existence. The sun hits the bed at the perfect angle. And I get to witness the rare and precious event known as the Cuddle Puddle. Here are the photos from that magical morning...",
    color: "purple",
  },
  {
    title: "Why Does My Cat Knock Everything Off Tables? (A Scientific Investigation)",
    date: "November 15, 2024",
    category: "Cat Behavior",
    excerpt:
      "Is it malice? Boredom? A deep-seated need to watch the world burn? I consulted with a feline behaviorist, read approximately 47 studies, and observed my own cats' destructive tendencies to bring you the answer. Spoiler: it's complicated...",
    color: "teal",
  },
  {
    title: "In Memory of Whiskers: Saying Goodbye to My First Cat",
    date: "November 1, 2024",
    category: "Personal Stories",
    excerpt:
      "Before Sir Fluffington III, before Mochi, before Biscuit, there was Whiskers. He was the cat who made me a cat person. He was there through college, heartbreak, and every major life change for 18 years. This is my love letter to him...",
    color: "slate",
  },
];

const categoryColors: Record<string, string> = {
  Adventures: "bg-coral-100 text-coral-700",
  "Cat Care Tips": "bg-amber-100 text-amber-700",
  "Photo Diaries": "bg-purple-100 text-purple-700",
  "Cat Behavior": "bg-teal-100 text-teal-700",
  "Personal Stories": "bg-slate-100 text-slate-700",
};

export function BlogList() {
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

    const elements = document.querySelectorAll(".post-animate");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Latest Posts
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fresh content, served with a side of cat hair
          </p>
        </div>

        <div className="space-y-8">
          {posts.map((post, index) => (
            <article
              key={post.title}
              className={`post-animate opacity-0 stagger-${index + 1} group bg-gradient-to-br from-cream-50 to-white rounded-3xl p-8 soft-shadow hover-lift border border-coral-100 hover:border-coral-200 transition-all cursor-pointer`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Content */}
                <div className="flex-1">
                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        categoryColors[post.category] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-gray-500 text-sm">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-coral-600 transition-colors leading-tight">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  {/* Read more */}
                  <div className="inline-flex items-center gap-2 text-coral-500 font-semibold group-hover:gap-3 transition-all">
                    <span>Read more</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Decorative element */}
                <div className="hidden md:flex flex-shrink-0 w-24 h-24 bg-gradient-to-br from-coral-100 to-coral-200 rounded-2xl items-center justify-center group-hover:from-coral-200 group-hover:to-coral-300 transition-all">
                  <span className="text-4xl">
                    {post.category === "Adventures" && "🐱"}
                    {post.category === "Cat Care Tips" && "💡"}
                    {post.category === "Photo Diaries" && "📸"}
                    {post.category === "Cat Behavior" && "🔍"}
                    {post.category === "Personal Stories" && "💜"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
