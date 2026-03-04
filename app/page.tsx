import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CatCards } from "@/components/cat-cards";
import { Features } from "@/components/features";
import { Testimonials } from "@/components/testimonials";
import { Subscribe } from "@/components/subscribe";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CatCards />
        <Features />
        <Testimonials />
        <Subscribe />
      </main>
      <Footer />
    </>
  );
}
