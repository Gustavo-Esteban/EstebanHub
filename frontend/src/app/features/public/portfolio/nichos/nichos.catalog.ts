import { Type } from '@angular/core';
import { Routes } from '@angular/router';

/**
 * Landing pages demonstrativas por nicho (pacote portfólio v5).
 * Cada uma é uma página completa, com marca fictícia, servida em /portfolio/<slug>.
 */
export interface NichoDemo {
  slug: string;
  nicho: string;
  marca: string;
  interacao: string;
  imagem: string;
  load: () => Promise<Type<unknown>>;
}

export const NICHOS: NichoDemo[] = [
  {
    slug: 'clinica-odonto-estetica',
    nicho: 'Clínica odonto/estética',
    marca: 'Lumina',
    interacao: 'Antes/depois arrastável + agendamento',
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
    imagem: 'assets/portfolio/solar-hero.jpg',
    load: () =>
      import('./energia-solar/energia-solar.component').then((m) => m.EnergiaSolarComponent),
  },
  {
    slug: 'restaurantes-bares',
    nicho: 'Restaurante/bar',
    marca: 'Casa Brasa',
    interacao: 'Cardápio interativo + reserva',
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
    imagem: 'assets/portfolio/academia-hero.jpg',
    load: () =>
      import('./academia-studio/academia-studio.component').then((m) => m.AcademiaStudioComponent),
  },
  {
    slug: 'barbearia-salao',
    nicho: 'Barbearia/salão',
    marca: 'Navalha & Co',
    interacao: 'Agendamento com total ao vivo',
    imagem: 'assets/portfolio/barbearia-hero.jpg',
    load: () =>
      import('./barbearia-salao/barbearia-salao.component').then((m) => m.BarbeariaSalaoComponent),
  },
  {
    slug: 'contabilidade',
    nicho: 'Contabilidade',
    marca: 'Prisma Contábil',
    interacao: 'Simulador de regime + abertura de empresa',
    imagem: 'assets/portfolio/contabilidade-hero.jpg',
    load: () =>
      import('./contabilidade/contabilidade.component').then((m) => m.ContabilidadeComponent),
  },
  {
    slug: 'pet-veterinaria',
    nicho: 'Pet/veterinária',
    marca: 'AuQmia Pet & Vet',
    interacao: 'Agendamento por porte + assinatura',
    imagem: 'assets/portfolio/pet-hero.jpg',
    load: () =>
      import('./pet-veterinaria/pet-veterinaria.component').then((m) => m.PetVeterinariaComponent),
  },
  {
    slug: 'arquitetura-interiores',
    nicho: 'Arquitetura/interiores',
    marca: 'Atelier Forma',
    interacao: 'Galeria com filtro + estimador por m²',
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
    imagem: 'assets/portfolio/idiomas-hero.jpg',
    load: () =>
      import('./escola-idiomas/escola-idiomas.component').then((m) => m.EscolaIdiomasComponent),
  },
  {
    slug: 'oficina-auto-center',
    nicho: 'Oficina/auto center',
    marca: 'Torque Auto Center',
    interacao: 'Orçamento de revisão ao vivo',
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
  title: `${n.marca} · Modelo ${n.nicho} | EstebanHub`,
  loadComponent: () => import('./nicho-page.component').then((m) => m.NichoPageComponent),
  resolve: { demo: () => n.load() },
}));
