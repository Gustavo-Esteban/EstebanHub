import {
  Component,
  ElementRef,
  HostListener,
  Type,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { NichoDemo } from './nichos.catalog';

/**
 * Moldura das landing pages demonstrativas:
 * - renderiza a demo do nicho (resolvida na rota);
 * - faz os links de âncora (href="#secao") rolarem dentro da página,
 *   já que com <base href="/"> eles levariam para a home;
 * - mostra um atalho de volta para o portfólio e o pedido de orçamento do EstebanHub.
 */
@Component({
  selector: 'app-nicho-page',
  standalone: true,
  imports: [NgComponentOutlet, RouterLink],
  template: `
    @if (demo(); as componente) {
      <ng-container *ngComponentOutlet="componente" />
    } @else {
      <div class="eh-loading">
        <h1>Site para {{ nicho.alvo }}</h1>
        <p>Carregando o modelo…</p>
      </div>
    }
    <div class="eh-bar">
      <a class="eh-pill" routerLink="/portfolio" aria-label="Voltar ao portfólio do EstebanHub">
        ← <span>Voltar ao portfólio</span>
      </a>
      <a class="eh-pill eh-cta" [href]="orcamentoUrl" target="_blank" rel="noopener">
        Quero um site assim
      </a>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .eh-loading {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 24px;
      text-align: center;
      background: #0f172a;
      color: #fff;
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    .eh-loading h1 { margin: 0; font-size: clamp(24px, 5vw, 40px); }
    .eh-loading p { margin: 0; color: #cbd5e1; }
    .eh-bar {
      position: fixed;
      left: 18px;
      bottom: 18px;
      z-index: 2147483000;
      display: flex;
      gap: 8px;
    }
    .eh-pill {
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
    .eh-cta { background: rgba(79, 70, 229, 0.95); }
    .eh-pill:hover { background: rgba(79, 70, 229, 0.95); transform: translateY(-2px); }
    @media (max-width: 600px) {
      /* Acima do botão de WhatsApp que cada demo tem no canto direito. */
      .eh-bar { left: 12px; bottom: 92px; }
      .eh-pill { padding: 10px 13px; }
      .eh-pill span { display: none; }
    }
  `],
})
export class NichoPageComponent {
  private readonly data = inject(ActivatedRoute).snapshot.data;
  readonly nicho = this.data['nicho'] as NichoDemo;
  readonly orcamentoUrl =
    'https://wa.me/5511970397086?text=' +
    encodeURIComponent(
      `Olá! Vi o modelo de site para ${this.nicho.alvo} e quero um orçamento.`
    );
  // Começa vazio para bater com o HTML gerado no build; a demo entra em seguida.
  readonly demo = signal<Type<unknown> | null>(null);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => this.demo.set(this.data['demo'] as Type<unknown>));
  }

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
