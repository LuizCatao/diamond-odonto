"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Gem, Users, HeartHandshake } from "lucide-react";
import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";

export function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="sobre" className="bg-gray-50 py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10 lg:gap-20">
        <Reveal>
          <motion.div
            animate={prefersReduced ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-[680/383] w-full overflow-hidden rounded-3xl border border-ink-900/10 shadow-[var(--shadow-card)]"
          >
            <Image
              src="/images/sobre.jpg"
              alt="Equipe da Clínica Diamond Odontológica"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
          </motion.div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-silver-600">
            Sobre a clínica
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-ink-950 sm:text-4xl">
            Excelência e cuidado em cada sorriso
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-900/70">
            A Clínica Diamond Odontológica oferece tratamentos completos para
            cuidar da saúde e da estética do seu sorriso. Nossa missão é
            proporcionar atendimento humanizado, conforto e excelência em cada
            consulta.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-[var(--shadow-soft)]">
              <Users className="mb-3 text-silver-600" size={22} strokeWidth={1.75} />
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-ink-950">
                <CountUp value={1000} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-ink-900/60">pacientes atendidos</p>
            </div>
            <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-[var(--shadow-soft)]">
              <Gem className="mb-3 text-silver-600" size={22} strokeWidth={1.75} />
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-ink-950">
                <CountUp value={5} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-ink-900/60">especialidades</p>
            </div>
            <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-[var(--shadow-soft)]">
              <HeartHandshake className="mb-3 text-silver-600" size={22} strokeWidth={1.75} />
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-ink-950">
                100%
              </p>
              <p className="mt-1 text-sm text-ink-900/60">Atendimento personalizado</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
