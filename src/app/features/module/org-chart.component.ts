import { DOCUMENT } from '@angular/common';
import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import {
  ORGANIZATION_CHART,
  OrgMember,
  OrgUnit
} from '../../core/plan-rh.config';
import { IconComponent } from '../../shared/icon/icon.component';

type OrgChartViewMode = 'directions' | 'cadres' | 'complete';
type OrgChartPrintMode = 'anonymized' | 'directions' | 'cadres' | 'complete';

interface OrgSearchResult {
  readonly id: string;
  readonly nodeId: string;
  readonly label: string;
  readonly detail: string;
  readonly type: 'entité' | 'membre';
}

interface PrintOption {
  readonly id: OrgChartPrintMode;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-org-chart',
  imports: [IconComponent],
  templateUrl: './org-chart.component.html',
  styleUrl: './org-chart.component.css',
  host: {
    '[attr.data-print-mode]': 'printMode()',
    '(document:keydown.escape)': 'closePrintDialog()'
  }
})
export class OrgChartComponent {
  private readonly document = inject(DOCUMENT);
  private readonly printButton = viewChild<ElementRef<HTMLButtonElement>>('printButton');
  private readonly printDialogTitle = viewChild<ElementRef<HTMLHeadingElement>>('printDialogTitle');

  protected readonly organization = ORGANIZATION_CHART;
  protected readonly query = signal('');
  protected readonly viewMode = signal<OrgChartViewMode>('complete');
  protected readonly focusedNodeId = signal('');
  protected readonly printDialogOpen = signal(false);
  protected readonly printMode = signal<OrgChartPrintMode>('complete');
  protected readonly selectedPrintMode = signal<OrgChartPrintMode>('anonymized');

  protected readonly printOptions: readonly PrintOption[] = [
    {
      id: 'anonymized',
      title: 'Structure anonymisée',
      description: 'Toutes les cases et tous les postes, sans le nom des occupants.'
    },
    {
      id: 'directions',
      title: 'Directions uniquement',
      description: 'Direction générale et directions de premier niveau.'
    },
    {
      id: 'cadres',
      title: 'Structure & cadres',
      description: 'Structure complète avec les dirigeants, managers et cadres.'
    },
    {
      id: 'complete',
      title: 'Structure complète',
      description: 'Structure, cadres et agents avec les noms des occupants.'
    }
  ];

  private readonly flattenedUnits = computed(() => this.flattenUnits(this.organization));

  protected readonly statistics = computed(() => {
    const units = this.flattenedUnits();
    const members = units.flatMap((unit) => [unit.leader, ...unit.members]);

    return [
      { label: 'Entités', value: units.length.toString().padStart(2, '0'), detail: '4 directions principales' },
      { label: 'Effectif consolidé', value: this.organization.headcount.toString(), detail: 'Tous niveaux confondus' },
      {
        label: 'Cadres identifiés',
        value: members.filter((member) => member.level !== 'agent').length.toString().padStart(2, '0'),
        detail: 'Direction et management'
      },
      {
        label: 'Postes vacants',
        value: this.organization.vacancies.toString().padStart(2, '0'),
        detail: 'Sur le périmètre affiché'
      }
    ] as const;
  });

  protected readonly searchResults = computed<readonly OrgSearchResult[]>(() => {
    const query = this.query().trim().toLocaleLowerCase('fr');

    if (query.length < 2) {
      return [];
    }

    const results: OrgSearchResult[] = [];

    for (const unit of this.flattenedUnits()) {
      if (
        unit.name.toLocaleLowerCase('fr').includes(query) ||
        unit.code.toLocaleLowerCase('fr').includes(query)
      ) {
        results.push({
          id: `unit-${unit.id}`,
          nodeId: unit.id,
          label: unit.name,
          detail: `${unit.kind} · ${unit.code}`,
          type: 'entité'
        });
      }

      for (const member of [unit.leader, ...unit.members]) {
        if (
          member.name.toLocaleLowerCase('fr').includes(query) ||
          member.role.toLocaleLowerCase('fr').includes(query)
        ) {
          results.push(this.memberResult(member, unit));
        }
      }
    }

    return results.slice(0, 8);
  });

  protected updateQuery(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      this.query.set(target.value);
      this.focusedNodeId.set('');
    }
  }

  protected clearSearch(): void {
    this.query.set('');
    this.focusedNodeId.set('');
  }

  protected selectView(mode: OrgChartViewMode): void {
    this.viewMode.set(mode);
  }

  protected focusResult(result: OrgSearchResult): void {
    this.viewMode.set('complete');
    this.focusedNodeId.set(result.nodeId);

    globalThis.setTimeout(() => {
      const node = this.document.getElementById(`org-node-${result.nodeId}`);
      node?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      node?.focus({ preventScroll: true });
    });
  }

  protected openPrintDialog(): void {
    this.printDialogOpen.set(true);
    globalThis.setTimeout(() => this.printDialogTitle()?.nativeElement.focus());
  }

  protected closePrintDialog(): void {
    if (!this.printDialogOpen()) {
      return;
    }

    this.printDialogOpen.set(false);
    globalThis.setTimeout(() => this.printButton()?.nativeElement.focus());
  }

  protected selectPrintMode(mode: OrgChartPrintMode): void {
    this.selectedPrintMode.set(mode);
  }

  protected printOrganization(): void {
    this.printMode.set(this.selectedPrintMode());
    this.printDialogOpen.set(false);

    globalThis.setTimeout(() => {
      this.document.defaultView?.print();
      globalThis.setTimeout(() => this.printButton()?.nativeElement.focus());
    });
  }

  protected isVisibleMember(member: OrgMember): boolean {
    return this.viewMode() === 'complete' || member.level !== 'agent';
  }

  protected nodeIsFocused(nodeId: string): boolean {
    return this.focusedNodeId() === nodeId;
  }

  private memberResult(member: OrgMember, unit: OrgUnit): OrgSearchResult {
    return {
      id: `member-${member.id}-${unit.id}`,
      nodeId: unit.id,
      label: member.name,
      detail: `${member.role} · ${unit.name}`,
      type: 'membre'
    };
  }

  private flattenUnits(root: OrgUnit): readonly OrgUnit[] {
    return [root, ...root.children.flatMap((child) => this.flattenUnits(child))];
  }
}
