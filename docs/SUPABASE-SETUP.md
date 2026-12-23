# Guia de Setup do Supabase - EstebanHub

Este guia contém as instruções passo a passo para configurar o projeto Supabase para o EstebanHub.

## 1. Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Faça login ou crie uma conta
3. Clique em "New Project"
4. Preencha:
   - **Name:** EstebanHub
   - **Database Password:** (gere uma senha forte e guarde no seu gerenciador de senhas)
   - **Region:** South America (São Paulo) ou mais próximo
5. Clique em "Create new project"
6. Aguarde 2-3 minutos até o projeto ficar pronto

## 2. Executar SQL Schema (Database)

1. No dashboard do Supabase, vá em **SQL Editor** (menu lateral esquerdo)
2. Clique em "+ New query"
3. Copie TODO o conteúdo do arquivo `supabase-schema.sql`
4. Cole no editor SQL
5. Clique em "Run" (ou pressione Ctrl+Enter)
6. Verifique se apareceu "Success. No rows returned" (significa que deu certo!)

**O que foi criado:**
- ✅ 5 tabelas (projects, testimonials, leads, services, settings)
- ✅ Indexes para performance
- ✅ Triggers de `updated_at` automático
- ✅ Row Level Security (RLS) ligado: só a API acessa os dados
- ✅ 1 registro inicial na tabela `settings`

## 3. Configurar Storage (Buckets de Imagens)

1. Ainda no **SQL Editor**, crie outra query ("+")
2. Copie TODO o conteúdo do arquivo `supabase-storage.sql`
3. Cole e execute (Run)
4. Verifique se deu sucesso

**O que foi criado:**
- ✅ Bucket `project-images` (imagens de projetos)
- ✅ Bucket `client-photos` (fotos de clientes/depoimentos)
- ✅ Bucket `assets` (logos, ícones, etc)
- ✅ Imagens abertas pela URL; enviar e apagar só pela API

### 3.1 Verificar Buckets

1. Vá em **Storage** (menu lateral esquerdo)
2. Você deve ver 3 buckets criados:
   - project-images
   - client-photos
   - assets

## 4. Criar Usuário Admin (Autenticação)

1. Vá em **Authentication** > **Users** (menu lateral esquerdo)
2. Clique em "+ Add user" ou "Create new user"
3. Preencha:
   - **Email:** seu-email@gmail.com (use um email real)
   - **Password:** (escolha uma senha forte para o admin)
   - **Auto Confirm User:** ✅ MARQUE esta opção (importante!)
4. Clique em "Create user"

**IMPORTANTE:** Este será o usuário admin que você usará para fazer login no painel administrativo do EstebanHub.

### 4.1 Liberar o painel só para esse usuário

1. No **SQL Editor**, crie outra query ("+")
2. Copie TODO o conteúdo do arquivo `supabase-seguranca.sql`
3. Troque `SEU-EMAIL-AQUI` pelo e-mail do usuário criado acima
4. Execute (Run)

### 4.2 Fechar o cadastro de novos usuários

1. Vá em **Authentication** > **Sign In / Providers**
2. Desligue **Allow new users to sign up**
3. Clique em "Save changes"

## 5. Obter Credenciais (API Keys)

> ⚠️ **Nunca escreva chaves ou senhas neste arquivo.** O repositório é público. Guarde-as no seu gerenciador de senhas.

A **Project URL** fica em **Settings** > **Data API** (use só até `.supabase.co`). As chaves ficam em **Settings** > **API Keys**.

| Valor | Onde usar | Pode ser público? |
|---|---|---|
| **Project URL** (`https://xxxxxxxxxxx.supabase.co`) | Backend e frontend | Sim |
| **Publishable key** (`sb_publishable_...`) | Frontend | Sim |
| **Secret key** (`sb_secret_...`) | Só no backend (`.env` ou painel do Render) | **Não, nunca** |

As chaves antigas (`anon` e `service_role`) devem ficar desativadas.

## 6. Verificar se está tudo OK

### 6.1 Verificar Tabelas

1. Vá em **Table Editor** (menu lateral esquerdo)
2. Você deve ver 5 tabelas:
   - projects
   - testimonials
   - leads
   - services
   - settings ✅ (deve ter 1 registro com dados da EstebanHub)

### 6.2 Verificar RLS (Segurança)

1. Clique em qualquer tabela (ex: `projects`)
2. Clique na aba **Policies**
3. Você deve ver:
   - ✅ RLS enabled
   - Nenhuma policy (só a API acessa os dados)

### 6.3 Verificar Storage

1. Vá em **Storage**
2. Deve ter 3 buckets:
   - project-images
   - client-photos
   - assets
3. Os 3 devem estar marcados como **Public**

### 6.4 Verificar Usuário Admin

1. Vá em **Authentication** > **Users**
2. Deve ter 1 usuário (seu email)
3. Status: **Confirmed** ✅

## 7. Próximo Passo

✅ **Parabéns!** Seu Supabase está configurado.

Agora você precisa configurar as variáveis de ambiente no projeto:

1. **Backend:** Criar arquivo `.env` em `backend/` com as credenciais
2. **Frontend:** Criar arquivo de environment em `frontend/src/environments/`

Consulte o arquivo `ENVIRONMENT-SETUP.md` para configurar as variáveis de ambiente.

---

## Troubleshooting (Problemas Comuns)

### Erro ao executar SQL

**Problema:** "permission denied" ou "already exists"

**Solução:**
- Certifique-se de que você está usando o SQL Editor do Supabase (não outro cliente)
- Se der "already exists", significa que já foi criado (pode ignorar)
- Tente executar novamente ou execute linha por linha

### Painel mostra erro 403

**Problema:** o login funciona, mas o painel não carrega nem salva dados

**Solução:**
- O usuário não tem o papel de admin. Execute `supabase-seguranca.sql` com o e-mail dele

### Storage não funciona

**Problema:** Erro ao fazer upload de imagens

**Solução:**
- Verifique se os buckets foram criados (Storage)
- Confirme que o usuário tem o papel de admin (passo 4.1)
- Teste com um arquivo pequeno (<1MB) primeiro

---

## Recursos Úteis

- [Documentação Supabase](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
- [Row Level Security (RLS)](https://supabase.com/docs/guides/auth/row-level-security)

---

**Dica:** Mantenha as credenciais (URL e API keys) em um local seguro. Você vai precisar delas para configurar o `.env` do backend e do frontend.
