import { Component, computed, ElementRef, input, output, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MODULES, ModuleId } from '../../core/plan-rh.config';
import { BrandComponent } from '../brand/brand.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, BrandComponent, IconComponent],
  templateUrl: './app-sidebar.component.html'
})
export class AppSidebarComponent {
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');

  readonly activeModuleId = input<ModuleId | null>(null);
  readonly dashboardActive = input(false);
  readonly closeRequested = output<void>();

  protected readonly managementModules = computed(() =>
    MODULES.filter((module) => module.id !== 'administration')
  );
  protected readonly administrationModule = MODULES.find(
    (module) => module.id === 'administration'
  );

  protected requestClose(): void {
    this.closeRequested.emit();
  }

  focusCloseButton(): void {
    this.closeButton()?.nativeElement.focus();
  }
}
