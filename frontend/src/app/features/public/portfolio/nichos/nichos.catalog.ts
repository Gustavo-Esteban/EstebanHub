import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Type, inject } from '@angular/core';
import { Routes } from '@angular/router';

/**
 * Landing pages demonstrativas por nicho (pacote portfólio v5).
 * Cada uma é uma página completa, com marca fictícia, servida em /portfolio/<slug>.
 * Ao incluir um nicho, adicione também a URL em public/sitemap.xml e a imagem de
 * prévia em public/assets/og/<slug>.jpg (scripts/gerar-previas.py).
 */
export interface NichoDemo {
  slug: string;
  nicho: string;
  marca: string;
  interacao: string;
  /** Completa "Site para ..." no título da página, na busca e no pedido de orçamento. */
  alvo: string;
  /** Completa "Modelo de site para ..., com ..." na descrição da página. */
  recursos: string;
  imagem: string;
  load: () => Promise<Type<unknown>>;
}

export const NICHOS: NichoDemo[] = [
  {
    slug: 'clinica-odonto-estetica',
    nicho: 'Clínica odonto/estética',
    marca: 'Lumina',
    interacao: 'Antes/depois arrastável + agendamento',
    alvo: 'clínica odontológica e estética',
    recursos: 'antes e depois interativo e agendamento online',
    imagem: 'assets/portfolio/clinica-hero.jpg',
    load: () =>
      import('./clinica-odonto-estetica/clinica-odonto-estetica.component').then(
        (m) => m.ClinicaOdontoEsteticaComponent
      ),
  },
  {
    slug: 'imobiliaria-alto-padrao',
    nicho: 'Imobiliária',
    marca: 'Reserva Alto · Vetta',
    interacao: 'Torre interativa por andar + simulador',
    alvo: 'imobiliária',
    recursos: 'escolha de unidade por andar e simulador de financiamento',
    imagem: 'assets/portfolio/imobiliaria-hero.jpg',
    load: () =>
      import('./imobiliaria-alto-padrao/imobiliaria-alto-padrao.component').then(
        (m) => m.ImobiliariaAltoPadraoComponent
      ),
  },
  {
    slug: 'advocacia-especializada',
    nicho: 'Advocacia previdenciária',
    marca: 'Almeida & Prado',
    interacao: 'Triagem + estimador de revisão',
    alvo: 'advogados',
    recursos: 'triagem de casos e estimativa de revisão de benefício',
    imagem: 'assets/portfolio/advocacia-hero.jpg',
    load: () =>
      import('./advocacia-especializada/advocacia-especializada.component').then(
        (m) => m.AdvocaciaEspecializadaComponent
      ),
  },
  {
    slug: 'energia-solar',
    nicho: 'Energia solar',
    marca: 'Lume Solar',
    interacao: 'Simulador de economia e payback',
    alvo: 'empresa de energia solar',
    recursos: 'simulador de economia e de retorno do investimento',
    imagem: 'assets/portfolio/solar-hero.jpg',
    load: () =>
      import('./energia-solar/energia-solar.component').then((m) => m.EnergiaSolarComponent),
  },
  {
    slug: 'restaurantes-bares',
    nicho: 'Restaurante/bar',
    marca: 'Casa Brasa',
    interacao: 'Cardápio interativo + reserva',
    alvo: 'restaurante e bar',
    recursos: 'cardápio interativo e reserva de mesa',
    imagem: 'assets/portfolio/restaurante-hero.jpg',
    load: () =>
      import('./restaurantes-bares/restaurantes-bares.component').then(
        (m) => m.RestaurantesBaresComponent
      ),
  },
  {
    slug: 'academia-studio',
    nicho: 'Academia/studio',
    marca: 'FORJA Studio',
    interacao: 'Planos mensal/anual + aula experimental',
    alvo: 'academia e studio',
    recursos: 'planos mensais e anuais e agendamento de aula experimental',
    imagem: 'assets/portfolio/academia-hero.jpg',
    load: () =>
      import('./academia-studio/academia-studio.component').then((m) => m.AcademiaStudioComponent),
  },
  {
    slug: 'barbearia-salao',
    nicho: 'Barbearia/salão',
    marca: 'Navalha & Co',
    interacao: 'Agendamento com total ao vivo',
    alvo: 'barbearia e salão',
    recursos: 'agendamento online com o total calculado na hora',
    imagem: 'assets/portfolio/barbearia-hero.jpg',
    load: () =>
      import('./barbearia-salao/barbearia-salao.component').then((m) => m.BarbeariaSalaoComponent),
  },
  {
    slug: 'contabilidade',
    nicho: 'Contabilidade',
    marca: 'Prisma Contábil',
    interacao: 'Simulador de regime + abertura de empresa',
    alvo: 'contabilidade',
    recursos: 'simulador de regime tributário e abertura de empresa',
    imagem: 'assets/portfolio/contabilidade-hero.jpg',
    load: () =>
      import('./contabilidade/contabilidade.component').then((m) => m.ContabilidadeComponent),
  },
  {
    slug: 'pet-veterinaria',
    nicho: 'Pet/veterinária',
    marca: 'AuQmia Pet & Vet',
    interacao: 'Agendamento por porte + assinatura',
    alvo: 'pet shop e veterinária',
    recursos: 'agendamento por porte do pet e planos de assinatura',
    imagem: 'assets/portfolio/pet-hero.jpg',
    load: () =>
      import('./pet-veterinaria/pet-veterinaria.component').then((m) => m.PetVeterinariaComponent),
  },
  {
    slug: 'arquitetura-interiores',
    nicho: 'Arquitetura/interiores',
    marca: 'Atelier Forma',
    interacao: 'Galeria com filtro + estimador por m²',
    alvo: 'arquitetos e designers',
    recursos: 'galeria de projetos com filtro e estimativa por m²',
    imagem: 'assets/portfolio/arquitetura-hero.jpg',
    load: () =>
      import('./arquitetura-interiores/arquitetura-interiores.component').then(
        (m) => m.ArquiteturaInterioresComponent
      ),
  },
  {
    slug: 'escola-idiomas',
    nicho: 'Escola de idiomas',
    marca: 'Vox Idiomas',
    interacao: 'Teste de nível + planos',
    alvo: 'escola de idiomas',
    recursos: 'teste de nível e apresentação dos planos',
    imagem: 'assets/portfolio/idiomas-hero.jpg',
    load: () =>
      import('./escola-idiomas/escola-idiomas.component').then((m) => m.EscolaIdiomasComponent),
  },
  {
    slug: 'oficina-auto-center',
    nicho: 'Oficina/auto center',
    marca: 'Torque Auto Center',
    interacao: 'Orçamento de revisão ao vivo',
    alvo: 'oficina mecânica',
    recursos: 'orçamento de revisão calculado na hora',
    imagem: 'assets/portfolio/oficina-hero.jpg',
    load: () =>
      import('./oficina-auto-center/oficina-auto-center.component').then(
        (m) => m.OficinaAutoCenterComponent
      ),
  },
  {
    slug: 'psicologia-terapia',
    nicho: 'Psicologia',
    marca: 'Serena Psicologia',
    interacao: 'Triagem de acolhimento + 1ª conversa',
    alvo: 'psicólogos',
    recursos: 'triagem de acolhimento e agendamento da primeira conversa',
    imagem: 'assets/portfolio/psicologia-hero.jpg',
    load: () =>
      import('./psicologia-terapia/psicologia-terapia.component').then(
        (m) => m.PsicologiaTerapiaComponent
      ),
  },
];

/**
 * Rotas de nível superior (fora do layout público: cada demo tem seu próprio header).
 * A moldura NichoPageComponent recebe o componente da demo, carregado sob demanda, via resolve.
 */
export const nichoRoutes: Routes = NICHOS.map((n) => ({
  path: `portfolio/${n.slug}`,
  title: `Site para ${n.alvo} | EstebanHub`,
  loadComponent: () => import('./nicho-page.component').then((m) => m.NichoPageComponent),
  data: {
    nicho: n,
    seo: {
      description: `Modelo de site para ${n.alvo}, com ${n.recursos}. Navegue pela demonstração e peça um orçamento.`,
      image: `assets/og/${n.slug}.jpg`,
    },
  },
  // No build só a moldura é gerada; a demo depende do navegador.
  resolve: { demo: () => (isPlatformBrowser(inject(PLATFORM_ID)) ? n.load() : null) },
}));
