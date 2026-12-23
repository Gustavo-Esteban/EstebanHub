-- ============================================
-- EstebanHub - Storage Configuration
-- Supabase Storage Buckets
-- ============================================

-- IMPORTANTE: Execute este script no SQL Editor do Supabase
-- após executar o supabase-schema.sql

-- ============================================
-- STORAGE BUCKETS
-- ============================================

-- Bucket público abre as imagens pela URL sem precisar de policy.
-- Enviar e apagar arquivos só pela API, que usa a chave secreta.

-- Criar bucket para imagens de projetos
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

-- Criar bucket para fotos de clientes (depoimentos)
INSERT INTO storage.buckets (id, name, public)
VALUES ('client-photos', 'client-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Criar bucket para logos e assets gerais
INSERT INTO storage.buckets (id, name, public)
VALUES ('assets', 'assets', true)
ON CONFLICT (id) DO NOTHING;
