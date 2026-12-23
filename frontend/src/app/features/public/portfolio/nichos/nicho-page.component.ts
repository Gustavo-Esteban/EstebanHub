import { Component, ElementRef, HostListener, Type, inject } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

/**
 * Moldura das landing pages demonstrativas:
 * - renderiza a demo do nicho (resolvida na rota);
 * - faz os links de âncora (href="#secao") rolarem dentro da página,
 *   já que com <base href="/"> eles levariam para a home;
 * - mostra um atalho de volta para o portfólio do EstebanHub.
 */
@Component({
  selector: 'app-nicho-page',
  standalone: true,
  imports: [NgComponentOutlet, RouterLink],
  template: `
    <ng-container *ngComponentOutlet="demo" />
    <a class="eh-back" routerLink="/portfolio" aria-label="Voltar ao portfólio do EstebanHub">
      ← <span>Voltar ao portfólio</span>
    </a>
  `,
  styles: [`
    :host { display: block; }
    .eh-back {
      position: fixed;
      left: 18px;
      bottom: 18px;
      z-index: 2147483000;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 16px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.82);
      color: #fff;
      font: 600 13px/1 system-ui, -apple-system, 'Segoe UI', sans-serif;
      text-decoration: none;
      backdrop-filter: blur(8px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
      transition: background 0.2s, transform 0.2s;
    }
    .eh-back:hover { background: rgba(79, 70, 229, 0.95); transform: translateY(-2px); }
    @media (max-width: 600px) {
      .eh-back { padding: 10px 13px; }
      .eh-back span { display: none; }
    }
  `],
})
export class NichoPageComponent {
  readonly demo = inject(ActivatedRoute).snapshot.data['demo'] as Type<unknown>;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
    const link = (event.target as HTMLElement | null)?.closest('a');
    const href = link?.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    event.preventDefault();
    const id = href.slice(1);
    if (!id) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = this.host.nativeElement.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
