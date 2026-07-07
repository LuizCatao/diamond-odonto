"use client";

import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { Reveal } from "./Reveal";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink-950 to-ink-800 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
            Agende sua avaliação hoje mesmo.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">
            Dê o primeiro passo para o sorriso que você sempre quis. Nossa
            equipe está pronta para te atender.
          </p>
          <a
            href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-10 py-[18px] text-base font-semibold text-ink-950 shadow-[0_14px_36px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-0.5 hover:bg-silver-300"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
