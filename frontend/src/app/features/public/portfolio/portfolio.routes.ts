import { Routes } from '@angular/router';

export const portfolioRoutes: Routes = [
  {
    path: '',
    title: 'Portfólio e modelos de site por nicho | EstebanHub',
    data: {
      seo: {
        description:
          'Modelos de site para clínicas, advogados, restaurantes, academias, imobiliárias e outros negócios. Navegue e veja como ficaria o seu.',
      },
    },
    loadComponent: () => import('./portfolio-list.component').then(m => m.PortfolioListComponent)
  },
  {
    path: ':slug',
    title: 'Projeto | EstebanHub',
    loadComponent: () => import('./portfolio-detail.component').then(m => m.PortfolioDetailComponent)
  }
];
