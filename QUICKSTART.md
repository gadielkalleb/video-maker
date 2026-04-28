# 🚀 Quick Start Guide - AI Video Studio

Guia rápido para rodar o projeto em 15 minutos.

---

## ⚡ TL;DR (Se você tem pressa)

```bash
# 1. Clone e instale
git clone <repo-url>
cd video-maker
npm install && cd apps/api && npm install && cd ../web && npm install && cd ../..

# 2. Configure .env (copie .env.example)
# apps/api/.env → adicione suas keys
# apps/web/.env.local → adicione URLs do Supabase

# 3. Setup Supabase (dashboard)
# - Crie projeto
# - Rode migration (SQL)
# - Crie buckets: videos, temp-audio

# 4. Rode!
npm run dev
# → Backend: http://localhost:3001
# → Frontend: http://localhost:3000
```

---

## 📋 Checklist Completo

### ✅ Pré-requisitos

- [ ] Node.js 18+ instalado
- [ ] npm ou yarn instalado
- [ ] Conta Supabase (free tier) criada
- [ ] API Key OpenAI (GPT-4 access)
- [ ] API Key ElevenLabs (free tier ok)

---

## 1️⃣ Clone e Instale (2 min)

```bash
# Clone o repositório
git clone <repo-url>
cd video-maker

# Instale dependências do root
npm install

# Instale backend
cd apps/api
npm install

# Instale frontend
cd ../web
npm install

# Volte para root
cd ../..
```

**Verificação:**
```bash
ls apps/api/node_modules  # deve listar pacotes
ls apps/web/node_modules  # deve listar pacotes
```

---

## 2️⃣ Setup Supabase (5 min)

### A. Criar Projeto

1. Acesse https://supabase.com/dashboard
2. Clique em **"New Project"**
3. Preencha:
   - Name: `ai-video-studio`
   - Database Password: crie uma senha forte (salve!)
   - Region: escolha mais próxima (ex: South America)
4. Clique em **"Create new project"**
5. Aguarde ~2 minutos (provisioning)

### B. Copiar Credenciais

Quando projeto estiver pronto:

1. Dashboard → **Settings** (ícone engrenagem) → **API**
2. Copie os valores:

```
Project URL: https://xxxxx.supabase.co
anon public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

⚠️ **IMPORTANTE:** `service_role` é secreta! Nunca commite.

### C. Rodar Migration

1. Dashboard → **SQL Editor** (ícone </> no menu lateral)
2. Clique em **"New query"**
3. Abra o arquivo `supabase/migrations/001_initial_schema.sql` do seu projeto
4. **Copie TODO o conteúdo** e cole no SQL Editor
5. Clique em **"Run"** (canto inferior direito)
6. Aguarde mensagem de sucesso: ✓ Success. No rows returned

**Verificar:**
- Dashboard → **Table Editor** → deve mostrar:
  - `profiles`
  - `video_jobs`

### D. Criar Storage Buckets

1. Dashboard → **Storage** (ícone pasta no menu lateral)
2. Clique em **"New bucket"**

**Bucket 1: videos**
- Name: `videos`
- Public: ✅ **Yes** (vídeos serão públicos)
- Clique em **"Create bucket"**

**Bucket 2: temp-audio**
- Name: `temp-audio`
- Public: ❌ **No** (áudios são temporários)
- Clique em **"Create bucket"**

**Verificar:**
- Storage deve mostrar 2 buckets: `videos` e `temp-audio`

---

## 3️⃣ Configurar Variáveis de Ambiente (3 min)

### Backend (.env)

```bash
cd apps/api
touch .env
```

Cole no arquivo `apps/api/.env`:

```env
# Supabase (do passo 2B)
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# OpenAI
OPENAI_API_KEY=sk-proj-xxxxx

# ElevenLabs
ELEVENLABS_API_KEY=xxxxx

# Server
PORT=3001
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)

```bash
cd ../web
touch .env.local
```

Cole no arquivo `apps/web/.env.local`:

```env
# Supabase (do passo 2B)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:3001
```

⚠️ **Atenção:** Frontend usa `anon public key`, backend usa `service_role key`!

---

## 4️⃣ Rodar o Projeto (1 min)

```bash
# Volte para root
cd ../..

# Rode tudo junto
npm run dev
```

Você verá:

```
> concurrently "npm run dev:api" "npm run dev:web"

[api] 🚀 API Server running on http://localhost:3001
[api] 📊 Health: http://localhost:3001/health
[web] ▲ Next.js 15.0.0
[web] - Local: http://localhost:3000
```

---

## 5️⃣ Testar (3 min)

### A. Health Check da API

Abra no navegador:
```
http://localhost:3001/health
```

Deve retornar:
```json
{
  "status": "ok",
  "timestamp": "2025-11-01T12:00:00.000Z"
}
```

✅ **Backend funcionando!**

### B. Frontend

Abra no navegador:
```
http://localhost:3000
```

Deve mostrar:
- Landing page com "AI Video Studio"
- Botões "Começar Grátis" e "Entrar"
- Cards de features

✅ **Frontend funcionando!**

### C. Criar Conta

1. Clique em **"Começar Grátis"**
2. Preencha:
   - Nome: Seu nome
   - Email: seu@email.com
   - Senha: mínimo 6 caracteres
3. Clique em **"Criar Conta"**
4. Deve redirecionar para `/dashboard`
5. Dashboard deve mostrar: "Bem-vindo de volta!" + seu email

✅ **Autenticação funcionando!**

### D. Verificar no Supabase

1. Dashboard Supabase → **Authentication** → **Users**
2. Deve mostrar seu usuário recém-criado
3. Dashboard → **Table Editor** → **profiles**
4. Deve mostrar seu profile com nome

✅ **Banco de dados funcionando!**

---

## 🎉 Pronto!

Seu ambiente está configurado e rodando!

### Próximos Passos

1. **Explorar o código:**
   - Backend: `apps/api/src/`
   - Frontend: `apps/web/src/`

2. **Ler documentação:**
   - [DOCUMENTATION.md](./DOCUMENTATION.md) - Guia completo
   - [README.md](./README.md) - Overview

3. **Implementar próximas features:**
   - Formulário de geração de vídeo
   - Integração do pipeline completo
   - Video player

---

## 🐛 Problemas Comuns

### "Cannot find module @supabase/supabase-js"

```bash
cd apps/api
npm install
```

### "NEXT_PUBLIC_SUPABASE_URL is not defined"

Verifique se `.env.local` está em `apps/web/` (não na root).

### "Invalid token" ao fazer request

1. Faça logout e login novamente
2. Verifique se `SUPABASE_URL` está correta em ambos .env

### Migration falhou no Supabase

1. Copie novamente o SQL de `001_initial_schema.sql`
2. Verifique se não tem caracteres especiais
3. Tente rodar CREATE TABLE por partes

### Backend não conecta com Supabase

1. Verifique se `SUPABASE_URL` está correta
2. Verifique se `SUPABASE_SERVICE_KEY` é a `service_role` (não anon)
3. Teste no browser: `https://xxxxx.supabase.co/rest/v1/`

---

## 💡 Dicas

### Desenvolvimento

```bash
# Rodar separadamente para ver logs melhor

# Terminal 1: Backend
cd apps/api
npm run dev

# Terminal 2: Frontend
cd apps/web
npm run dev
```

### Debug

**Backend:**
```typescript
// Em qualquer service
console.log('🐛 Debug:', variavel)
```

**Frontend:**
```typescript
// Em qualquer page
console.log('🐛 User:', user)
```

**Supabase:**
- Dashboard → Logs → ver requisições em tempo real

### Hot Reload

- Backend: `tsx watch` recarrega automaticamente
- Frontend: Next.js Fast Refresh funciona out-of-the-box

---

## 📞 Ajuda

Se algo não funcionar:

1. Verifique console do terminal (erros)
2. Verifique console do navegador (F12)
3. Verifique logs do Supabase Dashboard
4. Releia este guia passo a passo
5. Consulte [DOCUMENTATION.md](./DOCUMENTATION.md) → Troubleshooting

---

## 🔗 Links Úteis

- [Supabase Dashboard](https://supabase.com/dashboard)
- [OpenAI API Keys](https://platform.openai.com/api-keys)
- [ElevenLabs API Keys](https://elevenlabs.io/app/settings/api-keys)
- [Next.js Docs](https://nextjs.org/docs)

---

**Tempo total:** ~15 minutos ⏱️

**Dificuldade:** Fácil 🟢

**Status:** ✅ Testado em macOS e Linux

---

_Happy coding! 🚀_

