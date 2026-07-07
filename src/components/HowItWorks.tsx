"use client";

import { motion } from "framer-motion";
import { MessageCircle, ClipboardCheck, FileText, Sparkles } from "lucide-react";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";

const STEPS = [
  { icon: MessageCircle, title: "Agende pelo WhatsApp", description: "Fale com nossa equipe e marque seu horário em poucos minutos." },
  { icon: ClipboardCheck, title: "Realize sua avaliação", description: "Um exame completo pra entender exatamente o que seu sorriso precisa." },
  { icon: FileText, title: "Receba seu plano de tratamento", description: "Um plano claro, transparente e sob medida pra você." },
  { icon: Sparkles, title: "Transforme seu sorriso", description: "Acompanhamento próximo até você alcançar o resultado desejado." },
];

export function HowItWorks() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-silver-600">
            Como funciona
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-ink-950 sm:text-4xl">
            Do primeiro contato ao novo sorriso
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="relative mt-20 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-ink-900/15 to-transparent lg:block" />

          {STEPS.map((step, index) => (
            <motion.div key={step.title} variants={staggerItem} className="relative text-center">
              <div className="relative mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-ink-950 text-silver-300 shadow-[var(--shadow-card)] ring-8 ring-white">
                <step.icon size={22} strokeWidth={1.75} />
              </div>
              <span className="mb-2 block text-xs font-bold tracking-[0.2em] text-silver-600">
                0{index + 1}
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-ink-950">
                {step.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[220px] text-sm leading-relaxed text-ink-900/60">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
