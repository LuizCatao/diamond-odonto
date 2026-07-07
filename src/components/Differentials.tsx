"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Armchair, Cpu, GraduationCap, Gem, Heart, type LucideIcon } from "lucide-react";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";

type Differential = {
  icon: LucideIcon;
  title: string;
};

const ITEMS: Differential[] = [
  { icon: HeartHandshake, title: "Atendimento personalizado" },
  { icon: Armchair, title: "Ambiente confortável" },
  { icon: Cpu, title: "Tecnologia moderna" },
  { icon: GraduationCap, title: "Equipe especializada" },
  { icon: Gem, title: "Materiais de alta qualidade" },
  { icon: Heart, title: "Foco no bem-estar do paciente" },
];

export function Differentials() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-white/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-silver-300">
            Por que escolher a Diamond
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
            Diferenciais que fazem a diferença
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ITEMS.map((item) => (
            <motion.div
              key={item.title}
              variants={staggerItem}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-silver-300">
                <item.icon size={20} strokeWidth={1.75} />
              </span>
              <span className="text-[15px] font-medium text-white/90">{item.title}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
