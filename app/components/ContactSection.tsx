"use client";

import { FormEvent, useMemo, useState } from "react";
import SectionTitle from "@/app/components/SectionTitle";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

type FormState = {
  nom: string;
  email: string;
  telephone: string;
  typeEvenement: string;
  date: string;
  lieu: string;
  message: string;
};

const initialState: FormState = {
  nom: "",
  email: "",
  telephone: "",
  typeEvenement: "",
  date: "",
  lieu: "",
  message: ""
};

export default function ContactSection() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState<string>("");

  const canSubmit = useMemo(() => {
    return form.nom && form.email && form.typeEvenement && form.date && form.lieu && form.message;
  }, [form]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      setError("Merci de compléter les champs requis.");
      return;
    }

    setError("");

    try {
      const subject = encodeURIComponent(`Demande de devis - ${form.typeEvenement}`);
      const body = encodeURIComponent(
        `Nom: ${form.nom}\nEmail: ${form.email}\nTelephone: ${form.telephone || "Non renseigne"}\nType d'evenement: ${
          form.typeEvenement
        }\nDate: ${form.date}\nLieu: ${form.lieu}\n\nMessage:\n${form.message}`
      );
      window.location.href = `mailto:noveradrone@gmail.com?subject=${subject}&body=${body}`;

      setStatus("success");
      setForm(initialState);
      setTimeout(() => setStatus("idle"), 3500);
    } catch {
      setStatus("error");
      setError("Impossible d'ouvrir votre client email. Contactez-nous via WhatsApp.");
    }
  };

  const handleChange = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section id="contact" className="section-shell reveal-up">
      <SectionTitle
        eyebrow="Contact"
        title={<>Parlons de votre projet.</>}
        description="Recevez une proposition claire, rapide et adaptée à votre événement."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="glass rounded-3xl p-6">
          <h3 className="text-xl font-semibold">Zone couverte</h3>
          <p className="mt-3 text-slate-300">Manche, Orne, Calvados et plus largement la Normandie.</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Carte Normandie"
              src="https://www.google.com/maps?q=Normandie&output=embed"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass rounded-3xl p-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { label: "Nom", key: "nom", type: "text", required: true },
              { label: "Email", key: "email", type: "email", required: true },
              { label: "Telephone", key: "telephone", type: "tel", required: false },
              { label: "Type d'evenement", key: "typeEvenement", type: "text", required: true },
              { label: "Date", key: "date", type: "date", required: true },
              { label: "Lieu", key: "lieu", type: "text", required: true }
            ].map((field) => (
              <label key={field.key} className="text-sm text-slate-200">
                {field.label}
                <input
                  required={field.required}
                  value={form[field.key as keyof FormState]}
                  onChange={(e) => handleChange(field.key as keyof FormState, e.target.value)}
                  type={field.type}
                  className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 outline-none transition focus:border-blue-400"
                />
              </label>
            ))}
          </div>

          <label className="mt-4 block text-sm text-slate-200">
            Message
            <textarea
              required
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
              rows={5}
              className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 outline-none transition focus:border-blue-400"
            />
          </label>

          {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}

          <button
            className="mt-6 rounded-full bg-blue-500 px-6 py-3 font-medium text-white transition hover:bg-blue-400"
          >
            Envoyer la demande
          </button>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: status === "success" ? 1 : 0, y: status === "success" ? 0 : 8 }}
            className="mt-4 text-sm text-emerald-300"
          >
            Votre demande a bien été envoyée. Réponse rapide garantie.
          </motion.p>
        </form>
      </div>

      <a
        href="https://wa.me/33771764713"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </section>
  );
}
