import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MODULES } from '../../core/plan-rh.config';
import { BrandComponent } from '../../shared/brand/brand.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, BrandComponent, IconComponent],
  templateUrl: './home.page.html',
  styles: `
    :host {
      display: block;
      min-height: 100dvh;
    }
  `
})
export class HomePage {
  protected readonly modules = MODULES;
  protected readonly search = signal('');

  protected readonly filteredModules = computed(() => {
    const query = this.search().trim().toLocaleLowerCase('fr');

    if (!query) {
      return this.modules;
    }

    return this.modules.filter((module) => {
      const searchableContent = [
        module.title,
        module.kicker,
        module.description,
        ...module.items.map((item) => item.title)
      ]
        .join(' ')
        .toLocaleLowerCase('fr');

      return searchableContent.includes(query);
    });
  });

  protected updateSearch(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      this.search.set(target.value);
    }
  }
}
