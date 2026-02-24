"use client";

import { portfolioItems } from "@/data/content";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import SectionTitle from "@/app/components/SectionTitle";

const filters = ["Tous", "Mariage", "Domaine", "Evenement", "Paysage"] as const;

type Filter = (typeof filters)[number];

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("Tous");
  const [lightboxId, setLightboxId] = useState<number | null>(null);

  const list = useMemo(() => {
    if (activeFilter === "Tous") return portfolioItems;
    return portfolioItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const selected = portfolioItems.find((item) => item.id === lightboxId);

  return (
    <section id="portfolio" className="section-shell reveal-up">
      <SectionTitle
        eyebrow="Portfolio"
        title={<>Des images aeriennes pensées pour marquer les esprits.</>}
        description="Galerie interactive avec filtres par typologie de projet."
      />

      <div className="mb-8 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-5 py-2 text-sm transition ${
              activeFilter === filter ? "bg-blue-500 text-white" : "glass text-slate-200 hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <motion.button
            key={item.id}
            layout
            onClick={() => setLightboxId(item.id)}
            className="group glass relative block w-full overflow-hidden rounded-2xl text-left"
            whileHover={{ y: -4 }}
          >
            <Image
              src={item.image}
              alt={item.title}
              width={800}
              height={1100}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-center transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-sm text-blue-200">{item.category}</p>
              <p className="text-lg font-medium">{item.title}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxId(null)}
            className="fixed inset-0 z-[90] bg-black/90 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2"
            >
              <Image
                src={selected.image}
                alt={selected.title}
                width={1200}
                height={900}
                className="max-h-[72vh] rounded-2xl object-cover"
              />
              {selected.video ? (
                <iframe
                  src={selected.video}
                  title={selected.title}
                  className="h-[72vh] w-full rounded-2xl"
                  allow="autoplay; fullscreen; picture-in-picture"
                />
              ) : (
                <div className="glass flex h-[72vh] items-center justify-center rounded-2xl p-6 text-center text-slate-200">
                  Apercu video disponible sur demande pour ce projet.
                </div>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
