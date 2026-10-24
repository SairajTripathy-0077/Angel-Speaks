"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ExternalLink } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/data";

gsap.registerPlugin(ScrollTrigger);

export default function Products() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Parallax floating for product images
      gsap.utils.toArray<HTMLElement>(".product-img").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40 },
          {
            y: -40,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: container }
  );

  return (
    <section
      id="products"
      ref={container}
      className="py-32 relative bg-balatro-dark border-t-2 border-balatro-gold/20"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-24 md:mb-32">
          <h2 className="text-5xl md:text-7xl font-serif text-balatro-gold mb-6 font-bold tracking-tight">
            Sacred Offerings
          </h2>
          <div className="w-24 h-1 bg-balatro-red mx-auto mb-6" />
          <p className="text-sm md:text-base text-balatro-light/70 uppercase tracking-widest font-mono">
            Available on Amazon India
          </p>
        </div>

        {/* Products Grid / Flex Layout */}
        <div className="flex flex-wrap justify-center gap-x-12 lg:gap-x-16 gap-y-24">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: (idx % 3) * 0.15 }}
              className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-2.67rem)] max-w-sm group flex flex-col items-center text-center"
            >
              {/* Product Image Unboxed */}
              <div className="relative w-full h-80 mb-8">
                <div className="absolute inset-0 bg-balatro-gold/10 rounded-full blur-[60px] group-hover:bg-balatro-red/20 transition-colors duration-500" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img w-full h-full object-cover filter contrast-125 rounded-xl shadow-[8px_8px_0_rgba(217,56,46,0.3)] group-hover:shadow-[12px_12px_0_rgba(217,56,46,0.8)] transition-all duration-300"
                />
              </div>

              {/* Product Info */}
              <p className="text-balatro-blue font-mono text-xs sm:text-sm tracking-widest uppercase mb-2">
                {product.category}
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif text-balatro-light mb-6 group-hover:text-balatro-gold transition-colors">
                {product.name}
              </h3>

              <a
                href={product.affiliateUrl || "https://www.amazon.in"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold tracking-widest uppercase text-xs sm:text-sm border-b-2 border-balatro-red pb-1 hover:text-balatro-gold hover:border-balatro-gold transition-colors duration-300 group/link"
              >
                <ShoppingBag size={16} className="text-balatro-red group-hover/link:text-balatro-gold transition-colors" />
                <span>Buy on Amazon</span>
                <ExternalLink size={13} className="opacity-60 group-hover/link:opacity-100 transition-opacity" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
