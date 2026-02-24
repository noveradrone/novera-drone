"use client";

import SectionTitle from "@/app/components/SectionTitle";
import { testimonials } from "@/data/content";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((v) => (v + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const item = testimonials[index];

  return (
    <section className="section-shell reveal-up">
      <SectionTitle
        eyebrow="Temoignages"
        title={<>Ce que disent nos clients.</>}
        description="Un rendu visuel haut de gamme, une organisation fiable, une expérience sereine."
      />
      <div className="glass rounded-3xl p-8 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            <p className="mb-5 text-3xl text-amber-300">★★★★★</p>
            <p className="text-2xl leading-relaxed text-slate-100">“{item.quote}”</p>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-blue-200">{item.name}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
