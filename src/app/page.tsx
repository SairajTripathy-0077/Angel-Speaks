import { Header, Footer } from "@/components/layout";
import { Hero, About, Services, Products, Testimonials } from "@/components/sections";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col">
      <Header />
      <Hero />
      <About />
      <Services />
      <Products />
      <Testimonials />
      <Footer />
    </main>
  );
}
