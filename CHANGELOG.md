# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

---

## [0.1.0] - 2025-11-01

### 🎉 Primeira Release - Fase 1 MVP

Implementação completa da autenticação e estrutura base do projeto.

### ✨ Adicionado

#### Backend (apps/api/)
- Servidor Express com TypeScript configurado
- Middleware de autenticação (`auth.middleware.ts`)
  - Validação de JWT tokens do Supabase
  - Proteção de todas as rotas da API
- `SupabaseService` - integração completa com Supabase
  - Upload de vídeos para Storage (bucket: videos)
  - Upload de áudios temporários (bucket: temp-audio)
  - CRUD de jobs no PostgreSQL
  - Validação de ownership (RLS)
- `ScriptService` - geração de roteiros com GPT-4 Turbo
  - Suporte a 3 idiomas (pt-BR, en-US, es-ES)
  - Prompt engineering para conteúdo B2B
  - Validação de output JSON
- `AudioService` - conversão texto-para-voz com ElevenLabs
  - TTS multi-idioma
  - Cálculo de duração real com ffprobe
  - Salvamento local de MP3s
- Rotas da API:
  - `POST /api/video/generate` - Criar job de vídeo
  - `GET /api/video/status/:jobId` - Consultar status
  - `GET /api/video/list` - Listar jobs do usuário
  - `GET /health` - Health check

#### Frontend (apps/web/)
- Projeto Next.js 15 com App Router
- Supabase Auth integration
  - Browser client (`lib/supabase/client.ts`)
  - Server client (`lib/supabase/server.ts`)
- Páginas implementadas:
  - Landing page (`/`) com hero, features e pricing
  - Login (`/login`) com formulário e validação
  - Signup (`/signup`) com criação de conta
  - Dashboard (`/dashboard`) protegido server-side
- Tailwind CSS configurado
  - Design system com CSS variables
  - Suporte a dark mode
  - Gradientes modernos (blue → violet)
- TypeScript strict mode
- Inter font (Google Fonts)

#### Database (Supabase)
- Migration inicial (`001_initial_schema.sql`)
  - Tabela `profiles` (perfis de usuário)
  - Tabela `video_jobs` (histórico de gerações)
  - Índices otimizados (user_id, status, created_at)
- Row Level Security (RLS)
  - Policies de acesso baseadas em `auth.uid()`
  - Users só veem seus próprios dados
- Trigger `handle_new_user()`
  - Cria profile automaticamente no signup
  - Copia metadata (full_name) do auth

#### Infraestrutura
- Monorepo com npm workspaces
  - Root: scripts concurrentes
  - apps/api: Backend isolado
  - apps/web: Frontend isolado
- .gitignore configurado
  - node_modules, .env, storage/, .next/
- README.md com quick start
- DOCUMENTATION.md completa (60+ páginas)
- CHANGELOG.md (este arquivo)

### 🔧 Configuração

#### Variáveis de Ambiente
```env
# Backend
SUPABASE_URL, SUPABASE_SERVICE_KEY
OPENAI_API_KEY, ELEVENLABS_API_KEY
PORT, FRONTEND_URL

# Frontend
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_API_URL
```

#### Scripts npm
- `npm run dev` - Roda API + Frontend juntos
- `npm run dev:api` - Backend (porta 3001)
- `npm run dev:web` - Frontend (porta 3000)

### 🔒 Segurança

- Todas as rotas da API protegidas por autenticação
- Row Level Security ativo no banco
- Tokens JWT validados server-side
- CORS configurado para frontend específico
- Service role key isolada (não exposta no frontend)

### 📦 Dependências Principais

#### Backend
- express@4.18.2
- @supabase/supabase-js@2.39.0
- openai@4.28.0
- elevenlabs@0.7.0
- @remotion/bundler@4.0.0
- @remotion/renderer@4.0.0
- fluent-ffmpeg@2.1.2
- uuid@9.0.1

#### Frontend
- next@15.0.0
- react@18.3.1
- @supabase/ssr@0.0.10
- react-player@2.14.1
- tailwindcss@3.4.0
- lucide-react@0.312.0

### 🧪 Testado

- ✅ Signup com Supabase Auth
- ✅ Login com email/senha
- ✅ Sessão persistente entre reloads
- ✅ Dashboard protegido (redirect se não autenticado)
- ✅ Trigger de criação de profile funcionando
- ✅ Health check da API respondendo
- ✅ Middleware de autenticação bloqueando requests sem token

### 📝 Documentação

- README.md - Setup rápido e instruções básicas
- DOCUMENTATION.md - Documentação completa:
  - Arquitetura do sistema
  - Estrutura de diretórios detalhada
  - Fluxos de usuário ilustrados
  - API Reference completa
  - Database schema com diagrama ER
  - Guia de troubleshooting
  - Custos e métricas

### 🚧 Não Implementado (Próximas Versões)

- Orchestrator para coordenar pipeline completo
- Video Service com Remotion
- Formulário de geração de vídeo no frontend
- Página de status com polling
- Video player com react-player
- Sistema de limites (Free = 3 vídeos)
- Stripe integration
- Upload automático para Supabase Storage
- Email transacional
- Analytics

### 📊 Métricas

- **Linhas de código:** ~2.500
- **Arquivos criados:** 25+
- **Tempo de implementação:** 1 sessão
- **Cobertura de testes:** 0% (TDD para próximas fases)

---

## [Unreleased]

### 🔜 Planejado para v0.2.0 (Fase 2)

#### Backend
- [ ] Orchestrator Service completo
- [ ] Video Service com Remotion
- [ ] Background job processing
- [ ] Webhook para status updates
- [ ] Upload automático para Supabase Storage
- [ ] Cleanup de arquivos temporários

#### Frontend
- [ ] Formulário de geração (`/generate`)
- [ ] Página de status com polling (`/generate/:jobId`)
- [ ] Video player com react-player
- [ ] Lista de vídeos (`/videos`)
- [ ] Filtros (status, data, idioma)
- [ ] shadcn/ui components instalados

#### Features
- [ ] Sistema de limites por plano
- [ ] Modal de upgrade
- [ ] Settings page
- [ ] Logout functionality
- [ ] Toast notifications

### 🔜 Planejado para v0.3.0 (Fase 3 - Monetização)

- [ ] Stripe Checkout integration
- [ ] Planos: Starter ($29), Business ($49), Agency ($99)
- [ ] Billing portal (Stripe Customer Portal)
- [ ] Webhooks Stripe
- [ ] Watermark para free users
- [ ] Upgrade flow completo

### 🔜 Planejado para v0.4.0 (Fase 4 - Polish)

- [ ] Email transacional (welcome, video ready)
- [ ] Analytics (Posthog)
- [ ] Error boundaries
- [ ] Loading skeletons
- [ ] SEO optimization
- [ ] Multi-templates (3-5 estilos)

### 🔜 Planejado para v1.0.0 (Fase 5 - Production)

- [ ] Queue system (Bull)
- [ ] Rate limiting
- [ ] CDN (Cloudflare)
- [ ] Monitoring (Sentry)
- [ ] Deploy Vercel + Railway
- [ ] CI/CD pipeline
- [ ] E2E tests (Playwright)

---

## Formato do Changelog

### Categorias

- **✨ Adicionado** - Novas funcionalidades
- **🔧 Modificado** - Mudanças em funcionalidades existentes
- **🗑️ Removido** - Funcionalidades removidas
- **🐛 Corrigido** - Correção de bugs
- **🔒 Segurança** - Vulnerabilidades corrigidas
- **📦 Dependências** - Atualizações de pacotes
- **📝 Documentação** - Mudanças em docs
- **⚡ Performance** - Melhorias de performance
- **♻️ Refatoração** - Mudanças de código sem alterar funcionalidade

---

## Links

- [Repositório](https://github.com/gadielkalleb/video-maker)
- [Issues](https://github.com/gadielkalleb/video-maker/issues)
- [Documentação](./DOCUMENTATION.md)
- [README](./README.md)

---

_Mantido manualmente. Atualizar a cada release._

