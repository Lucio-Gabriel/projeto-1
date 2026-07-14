# Harmonic Crescent Pet

Landing page institucional para a **Harmonic Crescent Pet** — clínica e pet shop premium que oferece banho & tosa, atendimento veterinário, hotel para pets e loja de produtos selecionados.

## Tipo de Projeto

Site institucional / landing page de página única (SPA-style), construído com Next.js App Router e Server Components. Sem banco de dados ou autenticação — conteúdo estático gerenciado via `src/lib/content.ts`.

## Tech Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Linguagem | TypeScript 5 |
| Estilização | TailwindCSS 4 |
| Fontes | Geist, Geist Mono, Playfair Display (Google Fonts) |
| Lint/Type | ESLint 9 + tsc |

## Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Root layout com metadados e fontes
│   ├── page.tsx            # Home page (Server Component)
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── header.tsx
│   │   └── footer.tsx
│   └── sections/
│       ├── hero-section.tsx
│       ├── services-section.tsx
│       ├── about-section.tsx
│       └── testimonials-section.tsx
├── lib/
│   └── content.ts          # Dados estáticos (nav, serviços, depoimentos)
└── types/
    └── index.ts            # Types globais (NavLink, Service, Testimonial)
```

## Seções da Página

- **Hero** — chamada principal com CTA
- **Serviços** — Banho & Tosa, Atendimento Veterinário, Hotel para Pets, Pet Shop
- **Sobre** — história e diferenciais da empresa
- **Depoimentos** — avaliações de clientes reais
- **Rodapé** — contato e links

## Como Rodar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento (porta 3000)
npm run dev

# Build de produção
npm run build
npm start
```

## Scripts Disponíveis

```bash
npm run dev          # Servidor local
npm run build        # Build de produção
npm run start        # Iniciar build de produção
npm run lint         # Lint com ESLint
npm run type-check   # Checagem de tipos com tsc
```

## Variáveis de Ambiente

Copie `.env.example` para `.env.local` antes de rodar:

```bash
cp .env.example .env.local
```

## Deploy

Compatível com [Vercel](https://vercel.com) — basta conectar o repositório. Para outros provedores, use `npm run build` e sirva a pasta `.next/`.
