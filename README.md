# AI Video Studio

Plataforma SaaS que transforma texto em vídeos promocionais profissionais usando IA.

## Stack Técnica

- **Frontend:** Next.js 15 + shadcn/ui + Tailwind CSS
- **Backend:** Node.js + Express + TypeScript
- **Auth & Storage:** Supabase
- **IA:** GPT-4 Turbo (roteiros) + ElevenLabs (narração) + Remotion (vídeos)

## Estrutura do Projeto

```
video-maker/
├── apps/
│   ├── api/          # Backend Node.js/Express
│   ├── web/          # Frontend Next.js 15
│   └── video/        # Remotion video project
├── supabase/         # Migrations e config
└── package.json      # Root monorepo
```

## Setup Inicial

### 1. Instalar Dependências

```bash
npm install
cd apps/api && npm install
cd ../web && npm install
```

### 2. Configurar Supabase

1. Criar projeto em https://supabase.com/dashboard
2. Copiar **Project URL** e **Anon Key**
3. Rodar migration:

```sql
-- No Supabase SQL Editor, executar o conteúdo de:
supabase/migrations/001_initial_schema.sql
```

4. Configurar Storage Buckets:
   - Criar bucket `videos` (público)
   - Criar bucket `temp-audio` (privado)

### 3. Variáveis de Ambiente

**`apps/api/.env`:**
```env
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_KEY=eyJxxx...
OPENAI_API_KEY=sk-...
ELEVENLABS_API_KEY=...
PORT=3001
FRONTEND_URL=http://localhost:3000
```

**`apps/web/.env.local`:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Rodar o Projeto

```bash
# Root do projeto (roda API + Frontend juntos)
npm run dev

# Ou separadamente:
npm run dev:api   # Backend na porta 3001
npm run dev:web   # Frontend na porta 3000
```

## Funcionalidades Implementadas

### ✅ Fase 1: Autenticação (MVP)

- [x] Signup com Supabase Auth
- [x] Login com email/senha
- [x] Logout
- [x] Sessão persistente
- [x] Dashboard protegido
- [x] Landing page
- [x] Middleware de autenticação no backend

### 🚧 Próximas Features

- [ ] Formulário de geração de vídeo
- [ ] Integração GPT-4 (scripts)
- [ ] Integração ElevenLabs (TTS)
- [ ] Integração Remotion (render)
- [ ] Orchestrator (pipeline completo)
- [ ] Preview de vídeos
- [ ] Lista de vídeos gerados
- [ ] Sistema de limites (Free = 3 vídeos)
- [ ] Stripe integration (planos pagos)

## Endpoints da API

### Autenticação

Todos os endpoints requerem header:
```
Authorization: Bearer {supabase_jwt_token}
```

### `POST /api/video/generate`

Criar novo vídeo.

**Body:**
```json
{
  "inputText": "Descrição do produto (50-500 chars)",
  "duration": 30,
  "language": "pt-BR"
}
```

**Response:**
```json
{
  "jobId": "uuid",
  "status": "processing"
}
```

### `GET /api/video/status/:jobId`

Verificar status do vídeo.

**Response:**
```json
{
  "id": "uuid",
  "status": "processing",
  "progress": 45,
  "current_step": "Gerando narração...",
  "video_url": null
}
```

### `GET /api/video/list`

Listar vídeos do usuário.

**Response:**
```json
{
  "jobs": [
    {
      "id": "uuid",
      "status": "completed",
      "created_at": "2025-01-01T00:00:00Z",
      "video_url": "https://..."
    }
  ]
}
```

## Deploy

### Frontend (Vercel)

```bash
cd apps/web
vercel
```

### Backend (Railway)

```bash
cd apps/api
railway up
```

## Custos Estimados

| Item | Por vídeo | 100 vídeos/mês |
|------|-----------|----------------|
| GPT-4 Turbo | $0.02 | $2 |
| ElevenLabs | $0.24 | $24 |
| Supabase Pro | - | $25 |
| Railway | - | $20 |
| **Total** | **$0.26** | **$71** |

**Margem:** Com 10 clientes Starter ($29/mês) = $290 - $71 = **$219 (75%)**

## Suporte

Para problemas ou dúvidas, abra uma issue no GitHub.

## Licença

MIT
