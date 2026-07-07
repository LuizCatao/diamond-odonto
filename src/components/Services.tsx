"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Smile, Puzzle, Anchor, Scissors, Sparkles, ShieldCheck, ArrowRight, type LucideIcon } from "lucide-react";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { whatsappLink } from "@/lib/constants";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
};

const SERVICES: Service[] = [
  {
    icon: Smile,
    title: "Ortodontia",
    description:
      "Alinhamento dental com técnicas modernas e discretas, para um sorriso equilibrado e funcional.",
    image: "/images/servicos/ortodontia.jpg",
  },
  {
    icon: Puzzle,
    title: "Próteses",
    description:
      "Próteses fixas e móveis que devolvem função, conforto e naturalidade ao seu sorriso.",
    image: "/images/servicos/proteses.jpg",
  },
  {
    icon: Anchor,
    title: "Implantes Dentários",
    description:
      "Tecnologia de ponta para substituir dentes perdidos com segurança e resultado duradouro.",
    image: "/images/servicos/implantes.png",
  },
  {
    icon: Scissors,
    title: "Extração de Siso",
    description:
      "Procedimento cirúrgico seguro e humanizado, com foco no seu conforto e recuperação rápida.",
    image: "/images/servicos/extracao-siso.jpg",
  },
  {
    icon: Sparkles,
    title: "Botox",
    description:
      "Harmonização facial com técnica precisa, para realçar sua beleza de forma natural.",
    image: "/images/servicos/botox.jpg",
  },
  {
    icon: ShieldCheck,
    title: "Limpeza e Prevenção",
    description:
      "Profilaxia e cuidados preventivos regulares para manter sua saúde bucal em dia.",
    image: "/images/servicos/limpeza-prevencao.jpeg",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-gray-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-silver-600">
            Nossos serviços
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-ink-950 sm:text-4xl">
            Cuidado completo para o seu sorriso
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <motion.article
              key={service.title}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-2xl border border-ink-900/8 bg-white shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative p-8 pt-10">
                <span className="absolute -top-6 left-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink-950 text-silver-300 shadow-[var(--shadow-card)] ring-4 ring-white">
                  <service.icon size={20} strokeWidth={1.75} />
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-ink-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-900/65">
                  {service.description}
                </p>
                <a
                  href={whatsappLink(`Olá! Gostaria de saber mais sobre o serviço de ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950"
                >
                  Saiba mais
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
