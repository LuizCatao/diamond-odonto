"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";

const TRUST_ITEMS = [
  "Atendimento Humanizado",
  "Equipamentos Modernos",
  "Profissionais Qualificados",
];

type SlideVariant = "photo" | "panel" | "plain";

interface Slide {
  variant: SlideVariant;
  src: string;
  desktopPosition: string;
  mobilePosition: string;
}

const SLIDES: Slide[] = [
  {
    variant: "plain",
    src: "/images/hero-banner-2.png",
    desktopPosition: "78% center",
    mobilePosition: "80% 45%",
  },
  {
    variant: "plain",
    src: "/images/segundo-banner.png",
    desktopPosition: "72% center",
    mobilePosition: "90% 45%",
  },
  {
    variant: "plain",
    src: "/images/terceiro-banner.png",
    desktopPosition: "70% center",
    mobilePosition: "78% 40%",
  },
];

const SLIDE_DURATION = 7000;

function HeroCopy({ theme }: { theme: "dark" | "light" }) {
  const isLight = theme === "light";

  return (
    <>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] ${
          isLight
            ? "border-white/20 bg-white/10 text-white/80"
            : "border-ink-950/15 bg-ink-950/5 text-ink-950/70"
        }`}
      >
        Odontologia de alto padrão em Uberlândia
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`font-[family-name:var(--font-heading)] text-4xl font-bold leading-[1.15] sm:text-5xl ${
          isLight ? "text-white lg:text-5xl" : "text-ink-950 lg:text-6xl"
        }`}
      >
        Seu sorriso merece um atendimento de excelência.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-6 max-w-xl text-lg leading-relaxed ${
          isLight ? "text-white/70" : "text-ink-900/70"
        }`}
      >
        Tratamentos modernos, atendimento humanizado e tecnologia para cuidar
        do seu sorriso.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="mt-9 flex flex-col gap-4 sm:flex-row"
      >
        <a
          href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold shadow-[0_10px_30px_rgba(24,24,27,0.18)] transition-all hover:-translate-y-0.5 ${
            isLight
              ? "bg-white text-ink-950 hover:bg-white/90"
              : "bg-ink-950 text-white hover:bg-ink-800"
          }`}
        >
          Agendar pelo WhatsApp
        </a>
        <a
          href="#servicos"
          className={`inline-flex items-center justify-center rounded-full border px-8 py-4 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
            isLight
              ? "border-white/30 text-white hover:border-white/50 hover:bg-white/10"
              : "border-ink-950/20 text-ink-950 hover:border-ink-950/40 hover:bg-ink-950/5"
          }`}
        >
          Conheça nossos serviços
        </a>
      </motion.div>

      <motion.ul
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 flex flex-wrap gap-x-8 gap-y-3"
      >
        {TRUST_ITEMS.map((item) => (
          <li
            key={item}
            className={`flex items-center gap-2 text-sm ${
              isLight ? "text-white/70" : "text-ink-900/70"
            }`}
          >
            <CheckCircle2 size={18} className={isLight ? "text-white/50" : "text-silver-600"} />
            {item}
          </li>
        ))}
      </motion.ul>
    </>
  );
}

function DesktopCurve() {
  return (
    <svg
      className="pointer-events-none absolute top-0 left-[44%] z-10 h-full w-32 -translate-x-1/2 text-ink-950"
      viewBox="0 0 120 800"
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 0 H70 C35 130 95 260 50 400 C10 540 90 670 55 800 H0 Z" />
    </svg>
  );
}

function MobileCurve() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 w-full text-ink-950"
      viewBox="0 0 800 100"
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 100 V45 C150 5 250 70 400 35 C550 0 650 60 800 20 V100 Z" />
    </svg>
  );
}

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = SLIDES[currentSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  const goToPrevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goToNextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden bg-white pt-20 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Banner desktop */}
      <div className="absolute inset-x-0 top-24 bottom-0 hidden lg:flex">
        {slide.variant === "panel" ? (
          <>
            <div className="relative z-10 flex w-[44%] shrink-0 flex-col justify-center bg-ink-950 py-12 pr-12 pl-16 lg:pl-24">
              <div className="max-w-xl">
                <HeroCopy theme="light" />
              </div>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence mode="sync">
                <motion.div
                  key={slide.src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    sizes="100vw"
                    quality={90}
                    className="object-cover"
                    style={{ objectPosition: slide.desktopPosition }}
                    priority={currentSlide === 0}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <DesktopCurve />
          </>
        ) : (
          <div className="pointer-events-none absolute inset-0">
            <AnimatePresence mode="sync">
              <motion.div
                key={slide.src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="100vw"
                  quality={90}
                  className="object-cover"
                  style={{ objectPosition: slide.desktopPosition }}
                  priority={currentSlide === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Setas de navegação */}
        <button
          onClick={goToPrevSlide}
          aria-label="Banner anterior"
          className="absolute left-6 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink-950/10 bg-white/80 text-ink-950 shadow-[var(--shadow-card)] backdrop-blur transition-all hover:-translate-x-0.5 hover:bg-white"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={goToNextSlide}
          aria-label="Próximo banner"
          className="absolute right-6 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink-950/10 bg-white/80 text-ink-950 shadow-[var(--shadow-card)] backdrop-blur transition-all hover:translate-x-0.5 hover:bg-white"
        >
          <ChevronRight size={20} />
        </button>

        {/* Indicadores */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {SLIDES.map((s, index) => (
            <button
              key={s.src}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir para o slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-ink-950"
                  : "w-2 bg-ink-950/25 hover:bg-ink-950/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Banner mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-8 aspect-[3/4] w-full overflow-hidden lg:hidden"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slide.src}
              alt="Diamond Odontológica"
              fill
              sizes="100vw"
              quality={90}
              className="object-cover"
              style={{ objectPosition: slide.mobilePosition }}
              priority={currentSlide === 0}
            />
          </motion.div>
        </AnimatePresence>

        {slide.variant === "panel" && <MobileCurve />}

        <button
          onClick={goToPrevSlide}
          aria-label="Banner anterior"
          className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink-950 backdrop-blur transition-all hover:bg-white"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={goToNextSlide}
          aria-label="Próximo banner"
          className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink-950 backdrop-blur transition-all hover:bg-white"
        >
          <ChevronRight size={18} />
        </button>

        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {SLIDES.map((s, index) => (
            <button
              key={s.src}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir para o slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-white"
                  : "w-2 bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </motion.div>

      <div
        className={`relative mx-auto grid w-full max-w-7xl gap-12 px-6 lg:px-10 ${
          slide.variant === "panel" ? "lg:hidden" : ""
        }`}
      >
        <div
          className={`max-w-2xl ${
            slide.variant === "panel"
              ? "-mx-6 bg-ink-950 px-6 py-10"
              : slide.variant === "photo"
                ? "lg:rounded-3xl lg:bg-white/85 lg:p-10 lg:shadow-[var(--shadow-card)] lg:backdrop-blur-md"
                : ""
          }`}
        >
          <HeroCopy theme={slide.variant === "panel" ? "light" : "dark"} />
        </div>
      </div>
    </section>
  );
}
