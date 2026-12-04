# AV Soluções Digitais

Site institucional da **AV Soluções Digitais**: serviços (sites, cardápio online, portfólios, orçamento interativo, sistemas de gestão, PDV e SaaS), projetos entregues, sobre a empresa e contato por WhatsApp.

## Tecnologias
React 18, Vite, Tailwind CSS v4, React Router, i18next (PT/EN).

## Rodando localmente
```bash
cd FRONTEND-PORTIFOLIO
npm install
npm run dev     # http://localhost:5174
npm run build
```

## Estrutura (`FRONTEND-PORTIFOLIO/src`)
- `config/company.js`: dados da empresa (CNPJ, WhatsApp, cidade, redes). Campos vazios não aparecem no site.
- `features/site/`: Navbar, Hero, Services, Projects, About, Contact e Footer.
- `i18n/locales/`: textos em português e inglês (`site.*`).
- `components/ui/`, `theme/`, `hooks/`: peças compartilhadas e tema claro/escuro.

## Deploy
Vercel, com `FRONTEND-PORTIFOLIO/vercel.json` reescrevendo todas as rotas para o `index.html`.
