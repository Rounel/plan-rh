import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  MODULE_DATASETS,
  MODULES,
  PAGE_DATASETS,
  ModuleDefinition,
  ModuleDataset,
  ModuleId,
  ModuleMenuItem
} from '../../core/plan-rh.config';
import { AppSidebarComponent } from '../../shared/app-sidebar/app-sidebar.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { OrgChartComponent } from './org-chart.component';

@Component({
  selector: 'app-module-page',
  imports: [RouterLink, AppSidebarComponent, IconComponent, OrgChartComponent],
  templateUrl: './module.page.html',
  styles: `
    :host {
      display: block;
      min-height: 100dvh;
    }
  `,
  host: {
    '(document:keydown.escape)': 'closePanel()'
  }
})
export class ModulePage {
  private readonly route = inject(ActivatedRoute);
  private readonly sidebar = viewChild(AppSidebarComponent);
  private readonly mobileMenuButton = viewChild<ElementRef<HTMLButtonElement>>('mobileMenuButton');
  private readonly addButton = viewChild<ElementRef<HTMLButtonElement>>('addButton');
  private readonly createNameInput = viewChild<ElementRef<HTMLInputElement>>('createName');
  private readonly routeParameters = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap
  });

  protected readonly modules = MODULES;
  protected readonly search = signal('');
  protected readonly statusFilter = signal('');
  protected readonly primaryFilter = signal('');
  protected readonly secondaryFilter = signal('');
  protected readonly referenceFilter = signal('');
  protected readonly cardFilter = signal<{ readonly columnKey: string; readonly value: string } | null>(null);
  protected readonly activeMetricId = signal('');
  protected readonly mobileNavOpen = signal(false);
  protected readonly createPanelOpen = signal(false);
  protected readonly feedback = signal('');

  protected readonly moduleData = computed<ModuleDefinition>(() => {
    const moduleId = this.routeParameters().get('moduleId') as ModuleId | null;
    return MODULES.find((module) => module.id === moduleId) ?? MODULES[0];
  });

  protected readonly pageData = computed<ModuleMenuItem>(() => {
    const pageId = this.routeParameters().get('pageId');
    const module = this.moduleData();
    return module.items.find((item) => item.id === pageId) ?? module.items[0];
  });

  protected readonly pageKey = computed(() => `${this.moduleData().id}/${this.pageData().id}`);

  protected readonly dataset = computed(
    () => PAGE_DATASETS[this.pageKey()] ?? MODULE_DATASETS[this.moduleData().id]
  );

  protected readonly primaryFilterColumn = computed(() => this.dataset().columns[1] ?? this.dataset().columns[0]);

  protected readonly secondaryFilterColumn = computed(() => this.dataset().columns[2] ?? this.dataset().columns[0]);

  protected readonly referenceFilterColumn = computed(() => this.dataset().columns[0]);

  protected readonly referencePlaceholder = computed(
    () => `Ex: ${this.dataset().rows[0]?.[this.referenceFilterColumn().key] ?? 'RH-001'}`
  );

  protected readonly availableStatuses = computed(() => {
    const statuses = this.dataset().rows.map((row) => row['statut']);
    return [...new Set(statuses)].sort((first, second) => first.localeCompare(second, 'fr'));
  });

  protected readonly primaryFilterOptions = computed(() => this.uniqueValuesFor(this.primaryFilterColumn().key));

  protected readonly secondaryFilterOptions = computed(() => this.uniqueValuesFor(this.secondaryFilterColumn().key));

  protected readonly filteredRows = computed(() => {
    const query = this.search().trim().toLocaleLowerCase('fr');
    const status = this.statusFilter();
    const primary = this.primaryFilter();
    const secondary = this.secondaryFilter();
    const reference = this.referenceFilter().trim().toLocaleLowerCase('fr');
    const metricFilter = this.cardFilter();
    const primaryKey = this.primaryFilterColumn().key;
    const secondaryKey = this.secondaryFilterColumn().key;
    const referenceKey = this.referenceFilterColumn().key;

    return this.dataset().rows.filter((row) => {
      const matchesSearch =
        !query ||
        Object.values(row).some((value) => value.toLocaleLowerCase('fr').includes(query));
      const matchesStatus = !status || row['statut'] === status;
      const matchesPrimary = !primary || row[primaryKey] === primary;
      const matchesSecondary = !secondary || row[secondaryKey] === secondary;
      const matchesReference =
        !reference || row[referenceKey].toLocaleLowerCase('fr').includes(reference);
      const matchesMetric =
        !metricFilter || row[metricFilter.columnKey] === metricFilter.value;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPrimary &&
        matchesSecondary &&
        matchesReference &&
        matchesMetric
      );
    });
  });

  private readonly resetOnPageChange = effect(() => {
    this.pageKey();
    untracked(() => this.clearFilters());
  });

  protected updateSearch(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      this.search.set(target.value);
      this.clearMetricFilter();
    }
  }

  protected updateStatus(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLSelectElement) {
      this.statusFilter.set(target.value);
      this.clearMetricFilter();
    }
  }

  protected updatePrimaryFilter(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLSelectElement) {
      this.primaryFilter.set(target.value);
      this.clearMetricFilter();
    }
  }

  protected updateSecondaryFilter(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLSelectElement) {
      this.secondaryFilter.set(target.value);
      this.clearMetricFilter();
    }
  }

  protected updateReferenceFilter(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      this.referenceFilter.set(target.value);
      this.clearMetricFilter();
    }
  }

  protected resetFilters(): void {
    this.clearFilters();
    this.showFeedback('Les filtres ont été réinitialisés.');
  }

  protected activateMetric(metric: ModuleDataset['metrics'][number]): void {
    const metricId = metric.id ?? metric.label;

    if (this.activeMetricId() === metricId) {
      this.clearFilters();
      this.showFeedback('Vue d’ensemble rétablie.');
      return;
    }

    this.clearFilters();
    this.activeMetricId.set(metricId);
    this.cardFilter.set(metric.filter ?? null);

    if (metric.filter) {
      this.showFeedback(`Filtre « ${metric.label} » appliqué à la liste.`);
    } else {
      this.showFeedback('Tous les éléments sont affichés.');
    }
  }

  protected metricIsActive(metric: ModuleDataset['metrics'][number]): boolean {
    return this.activeMetricId() === (metric.id ?? metric.label);
  }

  private clearFilters(): void {
    this.search.set('');
    this.statusFilter.set('');
    this.primaryFilter.set('');
    this.secondaryFilter.set('');
    this.referenceFilter.set('');
    this.clearMetricFilter();
  }

  private clearMetricFilter(): void {
    this.cardFilter.set(null);
    this.activeMetricId.set('');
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

  protected openCreatePanel(): void {
    this.createPanelOpen.set(true);
    globalThis.setTimeout(() => this.createNameInput()?.nativeElement.focus());
  }

  protected closePanel(): void {
    const shouldRestoreFocus = this.createPanelOpen();
    this.createPanelOpen.set(false);

    if (shouldRestoreFocus) {
      globalThis.setTimeout(() => this.addButton()?.nativeElement.focus());
    }
  }

  protected createItem(event: SubmitEvent): void {
    event.preventDefault();
    this.createPanelOpen.set(false);
    this.showFeedback(`${this.pageData().title} : le brouillon a été créé.`);
  }

  protected exportData(): void {
    this.showFeedback(`Export de « ${this.pageData().title} » préparé.`);
  }

  protected showRowAction(): void {
    this.showFeedback('La fiche détaillée est prête à être consultée.');
  }

  protected statusClass(status: string): string {
    const normalizedStatus = status.toLocaleLowerCase('fr');

    if (
      normalizedStatus.includes('actif') ||
      normalizedStatus.includes('validé') ||
      normalizedStatus.includes('complet') ||
      normalizedStatus.includes('disponible') ||
      normalizedStatus.includes('opérationnel')
    ) {
      return 'status-badge status-badge--success';
    }

    if (
      normalizedStatus.includes('attention') ||
      normalizedStatus.includes('prioritaire') ||
      normalizedStatus.includes('surveillance') ||
      normalizedStatus.includes('suspendu') ||
      normalizedStatus.includes('à revoir')
    ) {
      return 'status-badge status-badge--warning';
    }

    return 'status-badge status-badge--neutral';
  }

  private showFeedback(message: string): void {
    this.feedback.set(message);
    globalThis.setTimeout(() => {
      if (this.feedback() === message) {
        this.feedback.set('');
      }
    }, 3200);
  }

  private uniqueValuesFor(columnKey: string): readonly string[] {
    const values = this.dataset().rows.map((row) => row[columnKey]).filter(Boolean);
    return [...new Set(values)].sort((first, second) => first.localeCompare(second, 'fr'));
  }
}
