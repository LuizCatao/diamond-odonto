import Image from "next/image";
import { Reveal } from "./Reveal";

const RESULTS = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/images/resultados/resultado-${n}.jpg`,
  alt: `Resultado antes e depois — caso ${n}`,
}));

const LOOP = [...RESULTS, ...RESULTS];

export function Results() {
  return (
    <section id="resultados" className="bg-gray-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-silver-600">
            Resultados reais
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-ink-950 sm:text-4xl">
            Sorrisos e transformações que falam por si
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-16">
        <div className="group marquee-fade overflow-hidden">
          <div className="marquee-track flex w-max gap-6 group-hover:[animation-play-state:paused]">
            {LOOP.map((item, index) => (
              <div
                key={`${item.src}-${index}`}
                className="relative h-[420px] w-[300px] shrink-0 overflow-hidden rounded-3xl border border-ink-900/10 shadow-[var(--shadow-card)] sm:h-[480px] sm:w-[340px]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 300px, 340px"
                  className="object-cover"
                  priority={index < 3}
                />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
