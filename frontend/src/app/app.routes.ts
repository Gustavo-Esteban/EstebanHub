import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { nichoRoutes } from './features/public/portfolio/nichos/nichos.catalog';

export const routes: Routes = [
  // Landing pages demonstrativas por nicho (/portfolio/<nicho>), em tela cheia, sem navbar do site.
  // Precisam vir antes do layout público para não caírem em portfolio/:slug.
  ...nichoRoutes,

  // Public routes (wrapped in PublicLayout with navbar + footer)
  {
    path: '',
    loadComponent: () =>
      import('./layout/public-layout/public-layout.component').then((m) => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Criação de sites, lojas virtuais e landing pages | EstebanHub',
        data: {
          seo: {
            description:
              'Criação de sites institucionais, lojas virtuais e landing pages por quem tem 6 anos de experiência em XP, Bradesco e TIM. Peça um orçamento grátis.',
          },
        },
        loadComponent: () =>
          import('./features/public/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'portfolio',
        loadChildren: () =>
          import('./features/public/portfolio/portfolio.routes').then((m) => m.portfolioRoutes),
      },
      {
        path: 'servicos',
        title: 'Serviços: site, loja virtual, landing page e SEO | EstebanHub',
        data: {
          seo: {
            description:
              'Sites institucionais, lojas virtuais, landing pages, manutenção e SEO. Veja o que está incluído em cada serviço e como trabalhamos.',
          },
        },
        loadChildren: () =>
          import('./features/public/services/services.routes').then((m) => m.servicesRoutes),
      },
      {
        path: 'sobre',
        title: 'Sobre a EstebanHub | Estratégia, design e código',
        data: {
          seo: {
            description:
              'Conheça a EstebanHub e Gustavo Esteban: mais de 6 anos de experiência em XP Investimentos, Bradesco e TIM para criar sites que geram contatos e vendas.',
          },
        },
        loadComponent: () =>
          import('./features/public/about/about.component').then((m) => m.AboutComponent),
      },
    ],
  },

  // Admin login (public)
  {
    path: 'admin/login',
    title: 'Painel | EstebanHub',
    data: { seo: { noindex: true } },
    loadComponent: () =>
      import('./features/admin/login/login.component').then((m) => m.LoginComponent),
  },

  // Admin routes (protected)
  {
    path: 'admin',
    title: 'Painel | EstebanHub',
    data: { seo: { noindex: true } },
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent
          ),
      },
      {
        path: 'projetos',
        loadChildren: () =>
          import('./features/admin/projects/projects.routes').then((m) => m.projectsRoutes),
      },
      {
        path: 'depoimentos',
        loadChildren: () =>
          import('./features/admin/testimonials/testimonials.routes').then(
            (m) => m.testimonialsRoutes
          ),
      },
      {
        path: 'leads',
        loadChildren: () =>
          import('./features/admin/leads/leads.routes').then((m) => m.leadsRoutes),
      },
      {
        path: 'configuracoes',
        loadComponent: () =>
          import('./features/admin/settings/settings.component').then(
            (m) => m.SettingsComponent
          ),
      },
    ],
  },

];
