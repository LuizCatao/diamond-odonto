"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";

// Depoimentos ilustrativos (texto fictício) — trocar pelos depoimentos reais dos
// pacientes assim que a clínica enviar. Sem nomes porque as mensagens originais
// (prints de destaque do Instagram) não traziam identificação do paciente.
type Testimonial = {
  context: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    context: "Paciente — Extração de Siso",
    quote:
      "gente, eu tava morrendo de medo de arrancar o siso e nem senti nada! super tranquilo, equipe atenciosa do começo ao fim. obrigada mesmo 🙏",
  },
  {
    context: "Paciente — Avaliação",
    quote:
      "fiz minha avaliação essa semana e já saí com o tratamento todo explicadinho, sem enrolação. gostei muito da atenção que me deram",
  },
  {
    context: "Paciente — Atendimento geral",
    quote:
      "ambiente super agradável, todo mundo simpático. nem parece consultório de tanto que fiquei à vontade haha recomendo de olhos fechados",
  },
  {
    context: "Paciente — Tratamento Ortodôntico",
    quote:
      "sempre tive trauma de dentista mas na Diamond foi diferente, fui super bem acolhida. já tô no meio do tratamento e tô adorando o resultado até agora 🦷",
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-silver-600">
            Depoimentos
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-ink-950 sm:text-4xl">
            Veja o que os nossos pacientes estão falando
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {TESTIMONIALS.map((item) => (
            <motion.article
              key={item.context}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              <Quote
                size={72}
                strokeWidth={0}
                fill="currentColor"
                className="pointer-events-none absolute -right-2 -top-3 text-ink-950/[0.04]"
              />
              <div className="relative mb-4 flex items-center justify-between">
                <div className="flex gap-0.5 text-ink-950">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/10 px-3 py-1 text-xs font-medium text-[#128C4A]">
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  via WhatsApp
                </span>
              </div>
              <p className="relative text-[15px] leading-relaxed text-ink-900/75">
                “{item.quote}”
              </p>
              <p className="relative mt-5 text-sm font-semibold text-ink-950">
                {item.context}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
