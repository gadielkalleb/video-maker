# 📚 Documentação Completa - AI Video Studio

> **Status:** MVP em desenvolvimento - Fase 1 (Autenticação) ✅ Completa

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura do Sistema](#arquitetura-do-sistema)
3. [Estrutura de Diretórios](#estrutura-de-diretórios)
4. [O Que Foi Implementado](#o-que-foi-implementado)
5. [Como Funciona](#como-funciona)
6. [Configuração e Setup](#configuração-e-setup)
7. [Fluxos de Usuário](#fluxos-de-usuário)
8. [API Reference](#api-reference)
9. [Database Schema](#database-schema)
10. [Próximos Passos](#próximos-passos)

---

## 🎯 Visão Geral

**AI Video Studio** é uma plataforma SaaS B2B que automatiza a criação de vídeos promocionais usando IA.

### Proposta de Valor
- **Entrada:** Texto descrevendo produto/serviço (50-500 caracteres)
- **Processo:** GPT-4 gera roteiro → ElevenLabs cria narração → Remotion renderiza vídeo
- **Saída:** Vídeo MP4 Full HD (1920x1080) em 2-5 minutos

### Target
- E-commerce e dropshipping
- Agências digitais
- Criadores de conteúdo B2B

### Modelo de Negócio
- **Free:** 3 vídeos (teste)
- **Starter:** $29/mês (10 vídeos)
- **Business:** $49/mês (50 vídeos)
- **Agency:** $99/mês (300 vídeos)

---

## 🏗️ Arquitetura do Sistema

### Stack Técnica

```
┌─────────────────────────────────────────────────┐
│         FRONTEND (Next.js 15)                   │
│  - App Router + Server Components              │
│  - shadcn/ui + Tailwind CSS                    │
│  - Supabase Client (Auth)                      │
└──────────────┬──────────────────────────────────┘
               │
          REST API (JWT Auth)
               │
┌──────────────▼──────────────────────────────────┐
│         BACKEND (Node.js + Express)             │
│  - TypeScript + ESM                             │
│  - Auth Middleware (Supabase JWT)               │
│  - Services: Script, Audio, Video               │
└──────────────┬──────────────────────────────────┘
               │
    ┌──────────┼──────────┐
    │          │          │
┌───▼──┐  ┌───▼───┐  ┌──▼─────┐
│Supa  │  │OpenAI │  │ElevenL.│
│base  │  │GPT-4  │  │  TTS   │
└──────┘  └───────┘  └────────┘
```

### Componentes Principais

| Componente | Tecnologia | Função |
|------------|-----------|--------|
| **Frontend** | Next.js 15 | Interface do usuário, autenticação |
| **Backend** | Node.js + Express | API REST, processamento de jobs |
| **Auth** | Supabase Auth | Login, signup, sessões |
| **Database** | Supabase PostgreSQL | Jobs, usuários, metadados |
| **Storage** | Supabase Storage | Vídeos finais, áudios temporários |
| **IA - Scripts** | OpenAI GPT-4 Turbo | Geração de roteiros comerciais |
| **IA - Narração** | ElevenLabs | Text-to-Speech multi-idioma |
| **IA - Vídeo** | Remotion | Renderização programática |

---

## 📁 Estrutura de Diretórios

```
video-maker/
├── apps/
│   ├── api/                           # Backend Node.js
│   │   ├── src/
│   │   │   ├── middleware/
│   │   │   │   └── auth.middleware.ts  # Valida JWT do Supabase
│   │   │   ├── routes/
│   │   │   │   └── video.routes.ts     # Endpoints REST
│   │   │   ├── services/
│   │   │   │   ├── supabase.service.ts # CRUD jobs + uploads
│   │   │   │   ├── script.service.ts   # GPT-4 integration
│   │   │   │   └── audio.service.ts    # ElevenLabs TTS
│   │   │   ├── types/
│   │   │   └── server.ts               # Express app
│   │   ├── storage/
│   │   │   ├── temp/                   # Áudios temporários
│   │   │   └── videos/                 # Vídeos locais (antes upload)
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── .env                        # Credenciais (gitignored)
│   │
│   ├── web/                            # Frontend Next.js 15
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── (auth)/
│   │   │   │   │   ├── login/
│   │   │   │   │   │   └── page.tsx    # Página de login
│   │   │   │   │   └── signup/
│   │   │   │   │       └── page.tsx    # Página de signup
│   │   │   │   ├── (dashboard)/
│   │   │   │   │   └── page.tsx        # Dashboard protegido
│   │   │   │   ├── layout.tsx          # Root layout
│   │   │   │   ├── page.tsx            # Landing page
│   │   │   │   └── globals.css         # Tailwind styles
│   │   │   ├── components/
│   │   │   │   └── ui/                 # shadcn/ui (futuro)
│   │   │   └── lib/
│   │   │       ├── supabase/
│   │   │       │   ├── client.ts       # Browser client
│   │   │       │   └── server.ts       # Server client
│   │   │       └── utils.ts            # Helpers (cn)
│   │   ├── public/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── next.config.js
│   │   ├── tailwind.config.ts
│   │   ├── postcss.config.js
│   │   └── .env.local                  # Env vars (gitignored)
│   │
│   └── video/                          # Remotion (futuro)
│       └── (não implementado ainda)
│
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql      # Schema do banco
│
├── package.json                        # Root monorepo
├── .gitignore
├── README.md                           # Quick start
└── DOCUMENTATION.md                    # Este arquivo
```

---

## ✅ O Que Foi Implementado

### Fase 1: Autenticação e Estrutura Base (COMPLETO)

#### Backend (`apps/api/`)

**1. Servidor Express (`server.ts`)**
- ✅ CORS configurado para frontend
- ✅ JSON body parser
- ✅ Health check endpoint (`/health`)
- ✅ Rotas de vídeo (`/api/video/*`)

**2. Middleware de Autenticação (`auth.middleware.ts`)**
```typescript
// Valida Bearer token do Supabase
authMiddleware(req, res, next)
  ↓
Extrai token do header Authorization
  ↓
Valida com supabase.auth.getUser(token)
  ↓
Se válido: anexa req.user e continua
Se inválido: retorna 401 Unauthorized
```

**3. Supabase Service (`supabase.service.ts`)**

Métodos implementados:
- `uploadVideo()` - Upload de MP4 para Supabase Storage (bucket: videos)
- `uploadTempAudio()` - Upload de MP3 temporário (bucket: temp-audio)
- `createJob()` - Cria registro de job no banco
- `updateJob()` - Atualiza status/progresso de job
- `getJob()` - Busca job específico (com validação de ownership)
- `listUserJobs()` - Lista todos os jobs do usuário

**4. Script Service (`script.service.ts`)**

GPT-4 Turbo integration:
```typescript
generateScript(inputText, duration, language)
  ↓
Calcula número de cenas (2-6) baseado na duração
  ↓
Envia prompt estruturado para GPT-4
  ↓
Retorna { title, scenes[], totalDuration }
```

Prompt engineering:
- Tom comercial B2B
- 15-25 palavras por cena
- JSON estruturado de saída
- Validação de conteúdo

**5. Audio Service (`audio.service.ts`)**

ElevenLabs TTS integration:
```typescript
generateNarration(scenes, language, jobId)
  ↓
Para cada cena:
  → Converte texto para áudio (ElevenLabs)
  → Salva MP3 local
  → Calcula duração real (ffprobe)
  ↓
Retorna array de { path, duration }
```

Suporte multi-idioma:
- pt-BR (Português Brasil)
- en-US (English)
- es-ES (Español)

**6. Rotas da API (`video.routes.ts`)**

Todos os endpoints requerem autenticação:

| Método | Endpoint | Função |
|--------|----------|--------|
| POST | `/api/video/generate` | Cria novo job de vídeo |
| GET | `/api/video/status/:jobId` | Consulta status do job |
| GET | `/api/video/list` | Lista jobs do usuário |

Validações:
- ✅ Token JWT válido
- ✅ InputText entre 50-500 chars
- ✅ Ownership dos jobs (RLS)

#### Frontend (`apps/web/`)

**1. Configuração Next.js 15**
- ✅ App Router (nova arquitetura)
- ✅ Server Components por padrão
- ✅ Route Groups: `(auth)` e `(dashboard)`
- ✅ Tailwind CSS configurado
- ✅ TypeScript strict mode

**2. Supabase Clients**

**Browser Client (`lib/supabase/client.ts`):**
```typescript
// Usado em Client Components
const supabase = createClient()
await supabase.auth.signInWithPassword(...)
```

**Server Client (`lib/supabase/server.ts`):**
```typescript
// Usado em Server Components/Actions
const supabase = createClient() // lê cookies automaticamente
const { data: { user } } = await supabase.auth.getUser()
```

**3. Páginas Implementadas**

**Landing Page (`app/page.tsx`):**
- Hero section com CTA
- Features em cards (Script IA, Narração, Render)
- Preview de pricing (Free, Starter, Business)
- Links para Login e Signup

**Login (`app/(auth)/login/page.tsx`):**
- Formulário: email + senha
- Client Component (`'use client'`)
- Tratamento de erros
- Redirect para dashboard após login
- Link para signup

**Signup (`app/(auth)/signup/page.tsx`):**
- Formulário: nome completo + email + senha
- Validação: senha mínimo 6 chars
- Metadata: `full_name` salva no profile (via trigger)
- Redirect para dashboard após signup
- Link para login

**Dashboard (`app/(dashboard)/page.tsx`):**
- Server Component (verifica auth server-side)
- Redirect para `/login` se não autenticado
- Exibe email do usuário
- Cards com stats (vídeos, plano, tempo)
- CTAs para gerar vídeo

**4. Design System**
- ✅ Gradientes modernos (blue → violet)
- ✅ Dark mode pronto (CSS variables)
- ✅ Componentes responsivos
- ✅ Tipografia Inter font

#### Database (Supabase)

**Schema SQL (`supabase/migrations/001_initial_schema.sql`)**

**Tabela: `profiles`**
```sql
id           UUID (PK, FK → auth.users)
email        TEXT (UNIQUE)
full_name    TEXT
created_at   TIMESTAMP
updated_at   TIMESTAMP
```

**Tabela: `video_jobs`**
```sql
id              UUID (PK)
user_id         UUID (FK → auth.users)
status          TEXT (processing|completed|failed)
progress        INTEGER (0-100)
current_step    TEXT

-- Input
input_text      TEXT
duration        INTEGER
language        TEXT

-- Output
video_url       TEXT
video_filename  TEXT
thumbnail_url   TEXT

-- Metadata
script_data     JSONB
error_message   TEXT
created_at      TIMESTAMP
completed_at    TIMESTAMP
```

**Row Level Security (RLS):**
- ✅ Users só veem seus próprios profiles
- ✅ Users só veem seus próprios jobs
- ✅ Users só podem criar jobs para si mesmos
- ✅ Policies baseadas em `auth.uid()`

**Trigger: `handle_new_user()`**
- Dispara quando novo usuário é criado (signup)
- Automaticamente insere registro em `profiles`
- Copia `full_name` do metadata do auth

**Índices:**
- `video_jobs_user_id_idx` (busca por usuário)
- `video_jobs_status_idx` (filtro por status)
- `video_jobs_created_at_idx` (ordenação DESC)

#### Configuração

**Variáveis de Ambiente:**

```env
# apps/api/.env
SUPABASE_URL=
SUPABASE_SERVICE_KEY=
OPENAI_API_KEY=
ELEVENLABS_API_KEY=
PORT=3001
FRONTEND_URL=http://localhost:3000

# apps/web/.env.local
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**Monorepo Scripts:**
```json
{
  "dev": "concurrently \"npm run dev:api\" \"npm run dev:web\"",
  "dev:api": "npm run dev -w apps/api",
  "dev:web": "npm run dev -w apps/web"
}
```

---

## 🔄 Como Funciona

### 1. Fluxo de Autenticação Completo

```
┌─────────────────────────────────────────────────────┐
│ 1. Usuário acessa Landing Page (/)                 │
│    - Hero + Features + Pricing                     │
│    - CTA: "Começar Grátis"                         │
└─────────────────┬───────────────────────────────────┘
                  │ Click
┌─────────────────▼───────────────────────────────────┐
│ 2. Signup Page (/signup)                           │
│    - Input: nome, email, senha                     │
│    - Submit → supabase.auth.signUp()               │
└─────────────────┬───────────────────────────────────┘
                  │ Success
┌─────────────────▼───────────────────────────────────┐
│ 3. Supabase Auth                                    │
│    - Cria usuário em auth.users                    │
│    - Trigger: handle_new_user()                    │
│    - Cria profile em public.profiles               │
│    - Retorna JWT token                             │
└─────────────────┬───────────────────────────────────┘
                  │ Token saved in cookies
┌─────────────────▼───────────────────────────────────┐
│ 4. Redirect to Dashboard (/dashboard)              │
│    - Server Component verifica auth                │
│    - Se não logado → redirect /login               │
│    - Se logado → exibe dashboard                   │
└─────────────────┬───────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────┐
│ 5. Chamadas à API                                   │
│    - Frontend envia: Authorization: Bearer {token} │
│    - Backend valida via authMiddleware             │
│    - Se válido → processa request                  │
│    - Se inválido → 401 Unauthorized                │
└─────────────────────────────────────────────────────┘
```

### 2. Fluxo de Geração de Vídeo (PLANEJADO)

```
┌─────────────────────────────────────────────────────┐
│ 1. Usuário preenche formulário                     │
│    - Input text: "Loja de roupas sustentáveis..." │
│    - Duration: 30s                                 │
│    - Language: pt-BR                               │
└─────────────────┬───────────────────────────────────┘
                  │ POST /api/video/generate
┌─────────────────▼───────────────────────────────────┐
│ 2. Backend cria job                                │
│    - supabase.createJob()                          │
│    - status: "processing", progress: 0             │
│    - Retorna jobId                                 │
└─────────────────┬───────────────────────────────────┘
                  │ Background processing
┌─────────────────▼───────────────────────────────────┐
│ 3. Script Generation (GPT-4)                       │
│    - Gera 3 cenas comerciais                       │
│    - progress: 10% → 30%                           │
│    - Salva script_data (JSONB)                     │
└─────────────────┬───────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────┐
│ 4. Audio Generation (ElevenLabs)                   │
│    - TTS para cada cena                            │
│    - Salva MP3s locais                             │
│    - progress: 30% → 60%                           │
└─────────────────┬───────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────┐
│ 5. Video Rendering (Remotion)                      │
│    - React components → MP4                        │
│    - Animações + gradientes                        │
│    - progress: 60% → 90%                           │
└─────────────────┬───────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────┐
│ 6. Upload to Supabase Storage                      │
│    - Upload MP4 para bucket "videos"               │
│    - URL pública gerada                            │
│    - progress: 90% → 100%                          │
└─────────────────┬───────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────┐
│ 7. Job Complete                                     │
│    - status: "completed"                           │
│    - video_url: "https://..."                      │
│    - Frontend mostra player                        │
└─────────────────────────────────────────────────────┘
```

### 3. Segurança e Validações

**Backend:**
- ✅ Todas as rotas protegidas por `authMiddleware`
- ✅ JWT token validado em cada request
- ✅ Ownership verificada (user só acessa seus jobs)
- ✅ Input validation (50-500 chars)
- ✅ Rate limiting (futuro)

**Database:**
- ✅ Row Level Security (RLS) ativo
- ✅ Policies baseadas em `auth.uid()`
- ✅ Foreign keys (user_id → auth.users)
- ✅ Check constraints (status enum)

**Frontend:**
- ✅ Server-side auth check (não apenas client)
- ✅ Token refresh automático (Supabase SDK)
- ✅ Protected routes via Server Components
- ✅ HTTPS only em produção

---

## ⚙️ Configuração e Setup

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Conta Supabase (free tier ok)
- API keys: OpenAI e ElevenLabs

### 1. Clone e Instale

```bash
git clone <repo-url>
cd video-maker

# Instalar root
npm install

# Instalar backend
cd apps/api
npm install

# Instalar frontend
cd ../web
npm install
```

### 2. Configure Supabase

**A. Criar Projeto:**
1. https://supabase.com/dashboard → New Project
2. Nome: `ai-video-studio`
3. Região: escolha mais próxima
4. Senha: salve em lugar seguro

**B. Rodar Migration:**
1. Dashboard → SQL Editor
2. Colar conteúdo de `supabase/migrations/001_initial_schema.sql`
3. Run → Verificar sucesso

**C. Configurar Storage:**
1. Dashboard → Storage → New Bucket
2. Criar `videos` (Public: Yes)
3. Criar `temp-audio` (Public: No)

**D. Copiar Credenciais:**
1. Dashboard → Settings → API
2. Copiar: `Project URL` e `anon public key`
3. Copiar: `service_role key` (secreta!)

### 3. Configure Variáveis de Ambiente

**`apps/api/.env`:**
```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbG...  # service_role key
OPENAI_API_KEY=sk-proj-...
ELEVENLABS_API_KEY=...
PORT=3001
FRONTEND_URL=http://localhost:3000
```

**`apps/web/.env.local`:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...  # anon public key
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Rodar o Projeto

**Opção 1: Tudo junto (recomendado)**
```bash
# Na raiz do projeto
npm run dev
```

**Opção 2: Separadamente**
```bash
# Terminal 1: Backend
cd apps/api
npm run dev
# → http://localhost:3001

# Terminal 2: Frontend
cd apps/web
npm run dev
# → http://localhost:3000
```

### 5. Testar Autenticação

1. Abrir http://localhost:3000
2. Clicar em "Começar Grátis"
3. Criar conta com email/senha
4. Verificar redirect para dashboard
5. Verificar no Supabase:
   - Dashboard → Authentication → Users (novo usuário)
   - Dashboard → Table Editor → profiles (novo profile)

---

## 👤 Fluxos de Usuário

### Novo Usuário

```
Landing (/) 
  → "Começar Grátis" 
  → Signup (/signup)
  → Preencher formulário
  → Submit
  → Dashboard (/dashboard) [autenticado]
  → Ver stats (0 vídeos, Free plan)
```

### Usuário Recorrente

```
Landing (/)
  → "Entrar"
  → Login (/login)
  → Email + senha
  → Dashboard (/dashboard)
  → Ver vídeos anteriores ou gerar novo
```

### Logout (FUTURO)

```
Dashboard
  → Menu de usuário
  → "Sair"
  → supabase.auth.signOut()
  → Redirect Landing (/)
```

---

## 🔌 API Reference

### Base URL
```
http://localhost:3001/api
```

### Autenticação

Todas as rotas requerem header:
```http
Authorization: Bearer {supabase_jwt_token}
```

O token é obtido após login:
```typescript
const { data: { session } } = await supabase.auth.getSession()
const token = session.access_token
```

---

### `GET /health`

Health check do servidor.

**Autenticação:** Não requerida

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-01T12:00:00.000Z"
}
```

---

### `POST /api/video/generate`

Cria novo job de geração de vídeo.

**Autenticação:** Requerida

**Body:**
```json
{
  "inputText": "Loja de roupas sustentáveis com entrega em 24h",
  "duration": 30,
  "language": "pt-BR"
}
```

**Validações:**
- `inputText`: 50-500 caracteres
- `duration`: 15, 30 ou 60
- `language`: pt-BR, en-US, es-ES

**Response 200:**
```json
{
  "jobId": "123e4567-e89b-12d3-a456-426614174000",
  "status": "processing",
  "message": "Vídeo sendo gerado. Use /status/:jobId para acompanhar."
}
```

**Response 400:**
```json
{
  "error": "O texto deve ter entre 50 e 500 caracteres"
}
```

**Response 401:**
```json
{
  "error": "Invalid token"
}
```

---

### `GET /api/video/status/:jobId`

Consulta status de um job.

**Autenticação:** Requerida

**Params:**
- `jobId` (UUID)

**Response 200 (Processing):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "user_id": "user-uuid",
  "status": "processing",
  "progress": 45,
  "current_step": "Gerando narração...",
  "input_text": "Loja de roupas sustentáveis...",
  "duration": 30,
  "language": "pt-BR",
  "video_url": null,
  "created_at": "2025-11-01T12:00:00.000Z"
}
```

**Response 200 (Completed):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "status": "completed",
  "progress": 100,
  "video_url": "https://xxx.supabase.co/storage/v1/object/public/videos/user-id/job-id.mp4",
  "video_filename": "job-id.mp4",
  "script_data": {
    "title": "Roupas Sustentáveis Express",
    "scenes": [...]
  },
  "completed_at": "2025-11-01T12:05:00.000Z"
}
```

**Response 404:**
```json
{
  "error": "Job not found"
}
```

---

### `GET /api/video/list`

Lista todos os jobs do usuário autenticado.

**Autenticação:** Requerida

**Response 200:**
```json
{
  "jobs": [
    {
      "id": "job-1-uuid",
      "status": "completed",
      "progress": 100,
      "video_url": "https://...",
      "created_at": "2025-11-01T10:00:00.000Z"
    },
    {
      "id": "job-2-uuid",
      "status": "processing",
      "progress": 60,
      "video_url": null,
      "created_at": "2025-11-01T11:00:00.000Z"
    }
  ]
}
```

**Ordenação:** `created_at DESC` (mais recente primeiro)

**Limite:** 50 jobs (paginação futura)

---

## 🗄️ Database Schema

### Diagrama ER

```
┌──────────────────┐         ┌──────────────────────┐
│   auth.users     │         │      profiles        │
├──────────────────┤         ├──────────────────────┤
│ id (PK)          │◄───────►│ id (PK, FK)          │
│ email            │         │ email                │
│ encrypted_pass   │         │ full_name            │
│ created_at       │         │ created_at           │
└──────────────────┘         │ updated_at           │
         │                   └──────────────────────┘
         │
         │ 1:N
         │
         ▼
┌──────────────────────────────────────┐
│           video_jobs                 │
├──────────────────────────────────────┤
│ id (PK)                              │
│ user_id (FK → auth.users)            │
│ status (processing|completed|failed) │
│ progress (0-100)                     │
│ current_step                         │
│ input_text                           │
│ duration                             │
│ language                             │
│ video_url                            │
│ video_filename                       │
│ script_data (JSONB)                  │
│ error_message                        │
│ created_at                           │
│ completed_at                         │
└──────────────────────────────────────┘
```

### Policies (RLS)

**profiles:**
- `Users can view own profile` - `SELECT WHERE auth.uid() = id`
- `Users can update own profile` - `UPDATE WHERE auth.uid() = id`

**video_jobs:**
- `Users can view own video jobs` - `SELECT WHERE auth.uid() = user_id`
- `Users can create video jobs` - `INSERT WITH CHECK auth.uid() = user_id`

### Índices

```sql
-- Otimizações de query
CREATE INDEX video_jobs_user_id_idx ON video_jobs(user_id);
CREATE INDEX video_jobs_status_idx ON video_jobs(status);
CREATE INDEX video_jobs_created_at_idx ON video_jobs(created_at DESC);
```

---

## 🚀 Próximos Passos

### Fase 2: Pipeline de Geração (Em Desenvolvimento)

- [ ] **Orchestrator Service** - coordena Script → Audio → Video
- [ ] **Video Service (Remotion)** - renderização de MP4
- [ ] **Formulário de Geração** - UI para criar vídeos
- [ ] **Página de Status** - polling com progress bar
- [ ] **Video Player** - preview com react-player
- [ ] **Background Jobs** - processamento assíncrono

### Fase 3: Features Avançadas

- [ ] **Sistema de Limites** - Free = 3 vídeos
- [ ] **Página de Vídeos** - lista com thumbnails
- [ ] **Filtros e Busca** - por status, data, idioma
- [ ] **Delete de Vídeos** - soft delete
- [ ] **Settings Page** - perfil e preferências
- [ ] **Watermark** - "Made with AI Video Studio" para free users

### Fase 4: Monetização

- [ ] **Stripe Integration** - checkout
- [ ] **Planos e Billing** - Starter, Business, Agency
- [ ] **Upgrade Flow** - modal ao atingir limite
- [ ] **Billing Portal** - gerenciar assinatura
- [ ] **Webhooks Stripe** - sync de status

### Fase 5: UX e Polish

- [ ] **Email Transacional** - welcome, video ready
- [ ] **Notifications** - toast messages
- [ ] **Loading States** - skeletons
- [ ] **Error Boundaries** - graceful failures
- [ ] **Analytics** - Posthog ou Mixpanel
- [ ] **SEO** - metadata, sitemap

### Fase 6: Scale

- [ ] **Queue System** - Bull ou BeeQueue
- [ ] **Retry Logic** - falhas temporárias
- [ ] **Rate Limiting** - proteção contra abuse
- [ ] **CDN** - Cloudflare para vídeos
- [ ] **Monitoring** - Sentry, Datadog
- [ ] **Multi-templates** - 3-5 estilos visuais

---

## 📊 Métricas e Custos

### Custos por Vídeo (30s)

| Item | Custo |
|------|-------|
| GPT-4 Turbo (script) | $0.02 |
| ElevenLabs (TTS) | $0.24 |
| Supabase Storage | $0.001 |
| **Total** | **$0.27** |

### Custos Mensais Fixos

| Item | Custo |
|------|-------|
| Supabase Pro | $25 |
| Railway (backend) | $20 |
| Vercel (frontend) | $0 (hobby) |
| **Total** | **$45** |

### Break-even

- **10 clientes Starter:** 10 × $29 = $290/mês
- **Custos:** $45 + (100 vídeos × $0.27) = $72
- **Margem:** $290 - $72 = **$218 (75%)**

### MRR Target (30 dias)

- 10 clientes = **$290 MRR** ✅ (objetivo inicial)

---

## 🛠️ Desenvolvimento

### Comandos Úteis

```bash
# Root
npm run dev              # Roda API + Frontend
npm run dev:api          # Apenas backend
npm run dev:web          # Apenas frontend
npm run build            # Build de todos os apps

# Backend
cd apps/api
npm run dev              # tsx watch (hot reload)
npm run build            # Compila TypeScript

# Frontend
cd apps/web
npm run dev              # Next.js dev server
npm run build            # Production build
npm run start            # Prod server
```

### Debug

**Backend:**
```typescript
// server.ts adicionar:
console.log('🐛 Debug:', variavel)
```

**Frontend:**
```typescript
// page.tsx adicionar:
console.log('🐛 User:', user)
```

**Supabase:**
- Dashboard → Logs → API Logs
- Dashboard → Auth → Users (verificar criação)
- Dashboard → Table Editor → video_jobs (verificar inserts)

### Linting

```bash
# Frontend
cd apps/web
npm run lint

# Backend (futuro)
cd apps/api
npm run lint
```

---

## 📝 Convenções de Código

### TypeScript

- ✅ Strict mode ativo
- ✅ Interfaces com PascalCase
- ✅ Tipos explícitos em funções públicas
- ✅ Evitar `any` (usar `unknown`)

### Naming

- Arquivos: `kebab-case.ts`
- Components: `PascalCase.tsx`
- Functions: `camelCase()`
- Constants: `UPPER_SNAKE_CASE`

### Commits

```
feat: adiciona autenticação com Supabase
fix: corrige redirect após login
docs: atualiza README com setup
refactor: melhora estrutura de services
```

---

## 🐛 Troubleshooting

### Problema: "Invalid token" no backend

**Causa:** Token expirado ou inválido

**Solução:**
1. Frontend: fazer logout e login novamente
2. Verificar se token está sendo enviado no header
3. Verificar se `SUPABASE_URL` está correta

### Problema: Migration falhou no Supabase

**Causa:** SQL com erro de sintaxe

**Solução:**
1. Copiar SQL novamente de `001_initial_schema.sql`
2. Verificar se não tem caracteres especiais
3. Rodar linha por linha para identificar erro

### Problema: Frontend não conecta com backend

**Causa:** CORS ou URL errada

**Solução:**
1. Verificar `NEXT_PUBLIC_API_URL` em `.env.local`
2. Verificar se backend está rodando na porta 3001
3. Testar http://localhost:3001/health

### Problema: "Module not found"

**Causa:** Dependências não instaladas

**Solução:**
```bash
# Limpar e reinstalar
rm -rf node_modules package-lock.json
npm install
cd apps/api && npm install
cd ../web && npm install
```

---

## 📚 Recursos e Links

### Documentação Oficial

- [Next.js 15](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [ElevenLabs API](https://docs.elevenlabs.io)
- [Remotion](https://www.remotion.dev/docs)
- [shadcn/ui](https://ui.shadcn.com)

### Tutoriais Relevantes

- [Supabase Auth com Next.js](https://supabase.com/docs/guides/auth/auth-helpers/nextjs)
- [RLS no Supabase](https://supabase.com/docs/guides/auth/row-level-security)
- [Remotion Quick Start](https://www.remotion.dev/docs/get-started)

---

## 🤝 Contribuindo

Este é um projeto privado, mas futuras contribuições podem seguir:

1. Fork do repositório
2. Criar branch: `git checkout -b feature/nova-feature`
3. Commit: `git commit -m 'feat: adiciona nova feature'`
4. Push: `git push origin feature/nova-feature`
5. Abrir Pull Request

---

## 📄 Licença

MIT

---

## ✨ Autor

Desenvolvido seguindo o PRD de **AI Video Studio** - Automated Video Generator for Businesses.

**Status do Projeto:** 🟡 MVP em desenvolvimento

**Última Atualização:** 2025-11-01

---

_Fim da Documentação_

