# Plataforma de Cursos com Next.js + NestJS + Upload de Vídeo + Progresso

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![NestJS](https://img.shields.io/badge/NestJS-10-red?style=flat-square&logo=nestjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=flat-square&logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=flat-square&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat-square&logo=tailwind-css)

Plataforma de cursos online completa construída do zero com Next.js no frontend e NestJS no backend. Inclui upload de vídeo para S3/R2, streaming seguro com URLs pré-assinadas, controle de progresso e painel administrativo.

## Acesse o curso completo

**https://destinodev.com/cursos/plataforma-cursos-nextjs-nestjs**

## Funcionalidades

- Autenticação JWT com access + refresh tokens
- Upload de vídeos para AWS S3 ou Cloudflare R2
- Streaming seguro com URLs pré-assinadas (expira em 1h)
- Controle de progresso por aula (marca ao assistir 90%)
- Sistema de matrículas
- Painel administrativo para gerenciar cursos
- Deploy: Vercel (frontend) + Railway (backend + PostgreSQL)

## Tecnologias

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- TanStack Query (React Query)
- Zustand

**Backend:**
- NestJS 10
- PostgreSQL + Prisma ORM
- JWT (access + refresh tokens)
- AWS S3 / Cloudflare R2 + Multer
- Docker (desenvolvimento local)

## Pré-requisitos

- Node.js v18+
- Docker Desktop
- Conta AWS ou Cloudflare (para vídeos)
- npm ou yarn

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/destinodev/plataforma-cursos-nextjs-nestjs.git
cd plataforma-cursos-nextjs-nestjs
```

### 2. Suba o banco de dados

```bash
docker-compose up -d
```

### 3. Configure o backend

```bash
cd backend
cp .env.example .env
# Edite .env com suas credenciais
npm install
npx prisma migrate dev
npm run start:dev
```

### 4. Configure o frontend

```bash
cd frontend
cp .env.example .env.local
# Edite .env.local
npm install
npm run dev
```

## Como executar

```bash
# Banco de dados (Docker)
docker-compose up -d

# Backend (porta 3001)
cd backend && npm run start:dev

# Frontend (porta 3000)
cd frontend && npm run dev
```

Acesse: http://localhost:3000

## Variáveis de Ambiente

### Backend (`backend/.env`)

```env
DATABASE_URL="postgresql://plataforma:plataforma123@localhost:5432/plataforma_cursos"
JWT_SECRET="gere-com-openssl-rand-base64-32"
JWT_REFRESH_SECRET="outra-chave-secreta-para-refresh"
AWS_ACCESS_KEY_ID="sua-access-key"
AWS_SECRET_ACCESS_KEY="sua-secret-key"
AWS_BUCKET_NAME="plataforma-videos"
AWS_REGION="us-east-1"
# Para Cloudflare R2 (opcional, substitui S3):
R2_ENDPOINT="https://SEU_ACCOUNT_ID.r2.cloudflarestorage.com"
PORT=3001
NODE_ENV=development
```

### Frontend (`frontend/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Estrutura do Projeto

```
plataforma-cursos-nextjs-nestjs/
├── docker-compose.yml
├── backend/               # API NestJS
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/          # JWT + Passport
│   │   ├── users/         # CRUD usuários
│   │   ├── courses/       # CRUD cursos
│   │   ├── modules/       # Módulos dos cursos
│   │   ├── lessons/       # Aulas + stream URL
│   │   ├── enrollments/   # Matrículas
│   │   ├── progress/      # Controle de progresso
│   │   ├── upload/        # Upload S3/R2
│   │   └── prisma/        # PrismaService
│   └── package.json
└── frontend/              # Next.js 14
    ├── src/
    │   ├── app/           # App Router
    │   ├── components/    # Componentes
    │   ├── lib/           # API client
    │   ├── hooks/         # Custom hooks
    │   ├── store/         # Zustand stores
    │   └── types/         # TypeScript types
    └── package.json
```

## Deploy

- **Frontend:** Vercel (conecte o repositório GitHub)
- **Backend:** Railway (adicione PostgreSQL no projeto)
- **Vídeos:** Cloudflare R2 (recomendado) ou AWS S3

Veja o Módulo 7 do curso para instruções detalhadas de deploy.
