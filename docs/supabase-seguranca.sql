-- ============================================
-- EstebanHub - Segurança
-- Define o admin e fecha o acesso direto ao banco
-- ============================================

-- Execute no SQL Editor do Supabase depois de criar o usuário admin.
-- Pode ser executado de novo sem problema. Se algo falhar, nada é alterado.
--
-- O site e o painel falam só com a API, que usa a chave secreta e não depende
-- destas permissões. Ninguém mais precisa de acesso, nem usuários logados.

BEGIN;

-- ============================================
-- ADMIN
-- ============================================

-- A API só aceita usuários com este papel.
-- TROQUE pelo e-mail que aparece em Authentication > Users.
DO $$
BEGIN
  UPDATE auth.users
  SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
  WHERE email = 'SEU-EMAIL-AQUI';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Nenhum usuário com este e-mail em Authentication > Users';
  END IF;
END $$;

-- ============================================
-- TABELAS
-- ============================================

-- Vale para as tabelas atuais e para as que forem criadas depois.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;

DROP POLICY IF EXISTS "Public can insert leads" ON leads;
DROP POLICY IF EXISTS "Public can view published projects" ON projects;
DROP POLICY IF EXISTS "Public can view published testimonials" ON testimonials;
DROP POLICY IF EXISTS "Public can view published services" ON services;
DROP POLICY IF EXISTS "Public can view settings" ON settings;
DROP POLICY IF EXISTS "Authenticated users can manage leads" ON leads;
DROP POLICY IF EXISTS "Authenticated users can manage projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can manage testimonials" ON testimonials;
DROP POLICY IF EXISTS "Authenticated users can manage services" ON services;
DROP POLICY IF EXISTS "Authenticated users can update settings" ON settings;

-- ============================================
-- ARQUIVOS
-- ============================================

-- As imagens continuam abrindo pela URL, porque os buckets são públicos.
DROP POLICY IF EXISTS "Public can view project images" ON storage.objects;
DROP POLICY IF EXISTS "Public can view client photos" ON storage.objects;
DROP POLICY IF EXISTS "Public can view assets" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload project images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload client photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload assets" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete project images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete client photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete assets" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update project images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update client photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update assets" ON storage.objects;

COMMIT;
