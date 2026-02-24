import SectionTitle from "@/app/components/SectionTitle";
import { services } from "@/data/content";

export default function ServicesSection() {
  return (
    <section className="section-shell reveal-up">
      <SectionTitle
        eyebrow="Prestations"
        title={<>Des offres premium pour chaque moment à valoriser.</>}
        description="Packages adaptables selon vos besoins créatifs, votre lieu et vos objectifs de communication."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.title}
            className="glass flex h-full flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-glow"
          >
            <h3 className="flex min-h-[64px] items-center text-2xl font-semibold">{service.title}</h3>
            <p className="mt-3 min-h-[72px] text-slate-300">{service.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-200">
              {service.details.map((detail) => (
                <li key={detail}>• {detail}</li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-6 inline-flex w-fit items-center rounded-full border border-white/20 px-4 py-1.5 text-sm leading-none transition hover:border-blue-400 hover:text-blue-200"
            >
              Demander un devis
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
