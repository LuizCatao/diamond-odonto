# Site — Clínica Diamond Odontológica

Landing page em **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion +
Lucide Icons**, conforme solicitado no briefing.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

Build de produção: `npm run build && npm start`.

## O que trocar antes de publicar

- **Logo**: hoje usa `public/images/logo.jpg`, o arquivo de baixa resolução (150×150) que o
  cliente enviou. Funciona bem em tamanhos pequenos (header, footer, favicon), mas para usos
  maiores vale pedir uma versão em alta resolução ou vetor (SVG/AI) e substituir o arquivo
  (mesmo nome, ou trocar as referências em `Header.tsx`, `Footer.tsx`, `Hero.tsx` e
  `layout.tsx`).
- **Fotos reais da clínica**: a seção "Sobre" (`About.tsx`) usa um placeholder visual
  (`Foto ilustrativa da clínica`) já que não recebemos fotos reais — trocar pelo `<Image>` do
  Next quando as fotos chegarem.
- **Depoimentos**: o cliente disse que vai mandar aos poucos — ainda não existe seção de
  depoimentos no site. Quando chegarem, criar `Testimonials.tsx` seguindo o padrão dos outros
  componentes e adicionar em `page.tsx`.
- **Dados de contato**: tudo centralizado em `src/lib/constants.ts` (telefone, WhatsApp,
  endereço, Instagram) — trocar ali atualiza o site inteiro de uma vez (botões, rodapé, mapa,
  schema SEO).
- **Domínio**: `SITE.url` em `constants.ts` está como placeholder
  (`https://www.clinicadiamond.com.br`) — trocar pelo domínio real assim que existir (usado no
  `metadataBase`, Open Graph e schema.org).

## Estrutura

```
site/
├── src/
│   ├── app/
│   │   ├── layout.tsx      (metadata, SEO, schema.org, fontes)
│   │   ├── page.tsx        (monta as seções na ordem)
│   │   ├── globals.css     (paleta de cores e tipografia — tema Tailwind v4)
│   │   └── icon.jpg        (favicon, usa a logo do cliente)
│   ├── components/
│   │   ├── Header.tsx, Hero.tsx, Services.tsx, Differentials.tsx,
│   │   │   About.tsx, HowItWorks.tsx, CtaSection.tsx, Contact.tsx, Footer.tsx
│   │   ├── WhatsAppFloat.tsx
│   │   ├── Reveal.tsx       (wrapper de animação de scroll reutilizável)
│   │   ├── CountUp.tsx      (contador animado dos números da seção Sobre)
│   │   └── icons/           (WhatsApp e Instagram — não existem no Lucide)
│   └── lib/constants.ts     (todos os dados do negócio — fonte única da verdade)
└── public/images/logo.jpg
```

## Notas técnicas

- Paleta de cores definida via `@theme` no `globals.css` (Tailwind v4 não usa mais
  `tailwind.config.js`) — azul-marinho, azul claro, cinza claro e dourado como destaque,
  inspirados na logo (losango + traços geométricos).
- Mapa do Google incorporado via `iframe` com URL de busca por endereço — não precisa de
  chave de API.
- Todas as seções usam `whileInView` do Framer Motion pra animar ao rolar a página, com
  `once: true` (anima só na primeira vez que aparece) e respeitando
  `prefers-reduced-motion` no contador de números.
- `npm run build` e `npm run lint` rodam limpos (sem erros de TypeScript/ESLint).
