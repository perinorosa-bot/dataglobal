# DataGlobal

Plataforma web de dados e visualizações sobre política internacional para sociedade civil.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 14 (App Router) |
| UI | React + Tailwind CSS 4 |
| Gráficos | D3.js + Recharts |
| CMS | Sanity v3 |
| Banco de dados | PostgreSQL (Supabase) + Prisma |
| Busca | Algolia |
| Deploy | Vercel |

## Setup

```bash
# 1. Clone e instale
git clone https://github.com/seu-repo/dataglobal
cd dataglobal
npm install

# 2. Configure variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com suas credenciais

# 3. Banco de dados
npx prisma migrate dev --name init
npx prisma generate

# 4. Sanity Studio (em outro terminal)
cd sanity && npm install && npx sanity dev

# 5. Desenvolvimento
npm run dev
```

## Estrutura

```
src/
├── app/          # Pages (App Router)
├── components/   # React components
│   ├── layout/   # Navbar, Footer, Ticker
│   ├── cards/    # InfoCard
│   ├── charts/   # HorizontalBar, AreaTimeline, Donut, etc.
│   ├── themes/   # ThemesGrid (colagem editorial)
│   └── ui/       # Primitivos de UI
├── lib/          # db, sanity, algolia, colors, format, export
├── types/        # TypeScript types
└── styles/       # globals.css + design tokens
```

## Roteiro de desenvolvimento

Ver `DataGlobal_Plano_Tecnico.docx` para o plano completo em 14 sessões.

## Importar dados externos

```bash
npm run data:import
```

Importa dados do World Bank, UNHCR, e outros. Saída em `src/data/imported/`.

## Licença

Creative Commons CC BY 4.0 — Dados e conteúdo livres para uso com atribuição.
