import { RenderMode, ServerRoute } from '@angular/ssr';
import { NICHOS } from './features/public/portfolio/nichos/nichos.catalog';

export const serverRoutes: ServerRoute[] = [
  // Páginas públicas geradas em HTML no build: o visitante vê o conteúdo
  // antes de o JavaScript carregar (a hospedagem é estática).
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'portfolio', renderMode: RenderMode.Prerender },
  { path: 'servicos', renderMode: RenderMode.Prerender },
  { path: 'sobre', renderMode: RenderMode.Prerender },
  // Nas demos por nicho só a moldura vai para o HTML (título, descrição e prévia
  // de link); a demo usa window e GSAP e é montada no navegador.
  ...NICHOS.map(
    (n): ServerRoute => ({ path: `portfolio/${n.slug}`, renderMode: RenderMode.Prerender })
  ),
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
