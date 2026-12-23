import { RenderMode, ServerRoute } from '@angular/ssr';
import { NICHOS } from './features/public/portfolio/nichos/nichos.catalog';

export const serverRoutes: ServerRoute[] = [
  // Páginas públicas geradas em HTML no build: o visitante vê o conteúdo
  // antes de o JavaScript carregar (a hospedagem é estática).
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'portfolio', renderMode: RenderMode.Prerender },
  { path: 'servicos', renderMode: RenderMode.Prerender },
  { path: 'sobre', renderMode: RenderMode.Prerender },
  // As demos por nicho usam window/document e GSAP direto no ngAfterViewInit:
  // são renderizadas só no navegador.
  ...NICHOS.map(
    (n): ServerRoute => ({ path: `portfolio/${n.slug}`, renderMode: RenderMode.Client })
  ),
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
