import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SeoData, SeoService } from './seo.service';

/** A cada navegação, aplica o `title` e o `data.seo` declarados na rota. */
@Injectable()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly seo = inject(SeoService);

  override updateTitle(state: RouterStateSnapshot): void {
    let data: SeoData | undefined;
    let route: ActivatedRouteSnapshot | null = state.root;
    while (route) {
      data = (route.data['seo'] as SeoData | undefined) ?? data;
      route = route.firstChild;
    }
    this.seo.apply(this.buildTitle(state) ?? 'EstebanHub', state.url, data);
  }
}
