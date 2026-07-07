import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Clínica Diamond Odontológica | Ortodontia, Implantes e Estética Dental em Uberlândia",
  description:
    "A Clínica Diamond Odontológica oferece ortodontia, implantes, próteses, botox e extração de siso em Uberlândia. Agende sua avaliação pelo WhatsApp.",
  keywords: [
    "clínica odontológica Uberlândia",
    "dentista Uberlândia",
    "implante dentário",
    "ortodontia",
    "extração de siso",
    "botox odontológico",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE.url,
    siteName: SITE.name,
    title: "Clínica Diamond Odontológica | Ortodontia, Implantes e Estética Dental em Uberlândia",
    description:
      "Tratamentos modernos, atendimento humanizado e tecnologia para cuidar do seu sorriso. Agende sua avaliação pelo WhatsApp.",
    images: ["/images/logo.jpg"],
  },
  icons: {
    icon: "/icon.jpg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: SITE.name,
  image: `${SITE.url}/images/logo.jpg`,
  telephone: `+55${SITE.phoneE164.slice(2)}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.street} - ${SITE.address.neighborhood}`,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.zip,
    addressCountry: "BR",
  },
  url: SITE.url,
  sameAs: [SITE.instagram.url],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
