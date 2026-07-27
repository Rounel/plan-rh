import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MODULES } from '../../core/plan-rh.config';
import { AppSidebarComponent } from '../../shared/app-sidebar/app-sidebar.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, AppSidebarComponent, IconComponent],
  templateUrl: './home.page.html',
  styles: `
    :host {
      display: block;
      min-height: 100dvh;
    }
  `
})
export class HomePage {
  private readonly sidebar = viewChild(AppSidebarComponent);
  private readonly mobileMenuButton = viewChild<ElementRef<HTMLButtonElement>>('mobileMenuButton');

  protected readonly modules = MODULES;
  protected readonly search = signal('');
  protected readonly mobileNavOpen = signal(false);
  protected readonly showModuleDirectory = false;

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

  protected toggleMobileNav(): void {
    if (this.mobileNavOpen()) {
      this.closeMobileNav();
      return;
    }

    this.mobileNavOpen.set(true);
    globalThis.setTimeout(() => this.sidebar()?.focusCloseButton());
  }

  protected closeMobileNav(): void {
    const shouldRestoreFocus = this.mobileNavOpen();
    this.mobileNavOpen.set(false);

    if (shouldRestoreFocus) {
      globalThis.setTimeout(() => this.mobileMenuButton()?.nativeElement.focus());
    }
  }
}
