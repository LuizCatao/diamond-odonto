export const SITE = {
  name: "Clínica Diamond Odontológica",
  shortName: "Diamond Odontológica",
  url: "https://www.clinicadiamond.com.br",
  phoneDisplay: "(34) 99735-7680",
  phoneE164: "5534997357680",
  address: {
    street: "R. Arthur Bernardes, 442",
    neighborhood: "Martins",
    city: "Uberlândia",
    state: "MG",
    zip: "38400-368",
    full: "R. Arthur Bernardes, 442 - Martins, Uberlândia - MG, 38400-368",
  },
  instagram: {
    handle: "@clinicaodontodiamond",
    url: "https://instagram.com/clinicaodontodiamond",
  },
} as const;

export function whatsappLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.phoneE164}?text=${encoded}`;
}

export const WHATSAPP_DEFAULT_MESSAGE = "Olá! Gostaria de agendar uma avaliação.";

export const GOOGLE_MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  SITE.address.full
)}&output=embed`;

export const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  SITE.address.full
)}`;

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Resultados", href: "#resultados" },
  { label: "Contato", href: "#contato" },
] as const;
