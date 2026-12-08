# CFC Golden Pro — Landing Page

Landing page comercial de alta conversão para o **CFC Golden Pro** (Itajaí, SC), desenvolvida com **React**, **TypeScript**, **Tailwind CSS** e **Vite**.

## Stack e Estrutura

- `index.html` — Metatags de SEO, Open Graph, tipografia (`Montserrat` + `Inter`) e dados estruturados `DrivingSchool` (JSON-LD).
- `src/config/siteConfig.ts` — Configuração central de telefone, WhatsApp (`wa.me/554732281310`), Instagram (`@cfcgoldenpro`), localização Google e dados institucionais.
- `src/data/landingContent.ts` — Copy estratégica das seções, cards de categorias (Primeira Habilitação, Categoria A, Categoria B, Categoria C, Mudança para Categoria D e A+B), diferenciais, etapas do processo e perguntas frequentes (FAQ).
- `src/components/` — Componentes modulares (`Navbar`, `HeroSection`, `LicenseOptionsSection`, `DifferentialsSection`, `ProcessSection`, `FaqSection`, `ConversionSection`, `Footer`, `PrivacyPolicyModal`, `FloatingWhatsApp`).

## Dados Provisórios Restantes

Em [`src/config/siteConfig.ts`](src/config/siteConfig.ts), os canais de WhatsApp, telefone (`(47) 3228-1310`), Instagram (`@cfcgoldenpro`), endereço (`Av. Osvaldo Reis, 839 - Fazenda, Itajaí - SC, 88306-003`) e horário de atendimento (`Seg a Sex: 08:00–19:00 | Sáb: 09:00–12:00`) já estão configurados conforme o perfil oficial no Google. Restam apenas os campos opcionais abaixo caso deseje exibí-los no rodapé:

- `contact.emailDisplay` e `contact.cnpjDisplay`.

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
```
