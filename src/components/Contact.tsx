"use client";

import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import { InstagramIcon } from "./icons/InstagramIcon";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import {
  SITE,
  GOOGLE_MAPS_EMBED_SRC,
  GOOGLE_MAPS_DIRECTIONS_URL,
} from "@/lib/constants";

const CARDS = [
  {
    icon: Phone,
    title: "Telefone",
    value: SITE.phoneDisplay,
    href: `tel:+55${SITE.phoneE164.slice(2)}`,
  },
  {
    icon: MapPin,
    title: "Endereço",
    value: `${SITE.address.street}\n${SITE.address.neighborhood}, ${SITE.address.city} - ${SITE.address.state}\n${SITE.address.zip}`,
    href: GOOGLE_MAPS_DIRECTIONS_URL,
  },
  {
    icon: InstagramIcon,
    title: "Instagram",
    value: SITE.instagram.handle,
    href: SITE.instagram.url,
  },
];

export function Contact() {
  return (
    <section id="contato" className="bg-gray-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-silver-600">
            Contato
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-ink-950 sm:text-4xl">
            Estamos prontos para te atender
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {CARDS.map((card) => (
            <motion.a
              key={card.title}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center rounded-2xl border border-ink-900/10 bg-white p-8 text-center shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
            >
              <span className="mb-5 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-ink-950 text-silver-300">
                <card.icon size={22} />
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-ink-950">
                {card.title}
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-900/65">
                {card.value}
              </p>
            </motion.a>
          ))}
        </motion.div>

        <Reveal delay={0.15} className="mt-14">
          <div className="overflow-hidden rounded-3xl border border-ink-900/10 shadow-[var(--shadow-card)]">
            <iframe
              src={GOOGLE_MAPS_EMBED_SRC}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Clínica Diamond Odontológica"
              className="block w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
