import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://estebanhub.com';
const DEFAULT_IMAGE = 'assets/og/estebanhub.jpg';

export interface SeoData {
  description?: string;
  /** Caminho a partir da raiz do site ou URL completa. */
  image?: string;
  /** Página que não deve aparecer no Google (painel, projeto inexistente). */
  noindex?: boolean;
}

/** Título, descrição, prévia de link e endereço canônico da página atual. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(title: string, path: string, seo: SeoData = {}): void {
    const url = SITE_URL + (path.split(/[?#]/)[0] || '/');
    const image = new URL(seo.image ?? DEFAULT_IMAGE, `${SITE_URL}/`).href;

    this.title.setTitle(title);
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    if (seo.description) {
      this.meta.updateTag({ name: 'description', content: seo.description });
      this.meta.updateTag({ property: 'og:description', content: seo.description });
    }

    if (seo.noindex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag('name="robots"');
    }
    this.setCanonical(seo.noindex ? null : url);
  }

  private setCanonical(url: string | null): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
