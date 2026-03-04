import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BlogHero } from "@/components/blog-hero";
import { BlogList } from "@/components/blog-list";
import { BlogCTA } from "@/components/blog-cta";

export const metadata: Metadata = {
  title: "The Blog - Lena's Cat Blog",
  description: "Browse all posts from Lena's Cat Blog — stories, tips, and tales from life with three chaotic cats.",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main>
        <BlogHero />
        <BlogList />
        <BlogCTA />
      </main>
      <Footer />
    </>
  );
}
