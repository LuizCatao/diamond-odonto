import Image from "next/image";
import { Phone, MapPin } from "lucide-react";
import { InstagramIcon } from "./icons/InstagramIcon";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-ink-950 pt-16 pb-8 text-white/70">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#inicio" className="flex items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-white/15">
                <Image src="/images/logo.jpg" alt="Diamond Odontológica" fill className="object-cover" />
              </span>
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                Diamond <span className="text-silver-300">Odontológica</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Tratamentos modernos, atendimento humanizado e tecnologia para
              cuidar do seu sorriso.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Links rápidos</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Contato</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-silver-300" />
                <a href={`tel:+55${SITE.phoneE164.slice(2)}`} className="hover:text-white">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-silver-300" />
                <span>{SITE.address.full}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Redes sociais</h4>
            <a
              href={SITE.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              <InstagramIcon size={16} />
              {SITE.instagram.handle}
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
