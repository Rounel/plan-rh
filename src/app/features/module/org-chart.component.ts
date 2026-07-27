import { DOCUMENT } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked
} from '@angular/core';
import { OrganizationChart } from 'primeng/organizationchart';
import type {
  OrgChartNode,
  OrganizationChartNodeKeys
} from 'primeng/types/organizationchart';
import {
  ORGANIZATION_CHART,
  OrgMember,
  OrgUnit
} from '../../core/plan-rh.config';
import { IconComponent } from '../../shared/icon/icon.component';

type OrgChartView = 'legende' | 'par-direction' | 'par-structure' | 'a-vide' | 'complet';
type PeopleMode = 'none' | 'leader' | 'all' | 'anonymous';

interface OrgChartBuildOptions {
  readonly maximumDepth: number;
  readonly peopleMode: PeopleMode;
}

interface OrgPersonCard {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly initials: string;
  readonly vacant: boolean;
}

interface OrgChartCardData {
  readonly id: string;
  readonly name: string;
  readonly code: string;
  readonly kind: OrgUnit['kind'];
  readonly depth: number;
  readonly headcount: number;
  readonly vacancies: number;
  readonly people: readonly OrgPersonCard[];
}

interface OrgChartViewPresentation {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly canvasLabel: string;
}

interface OrgLegendItem {
  readonly className: string;
  readonly title: string;
  readonly description: string;
}

const VIEW_PRESENTATIONS: Record<OrgChartView, OrgChartViewPresentation> = {
  legende: {
    eyebrow: 'Référentiel de lecture',
    title: 'Légende de l’organigramme',
    description:
      'Retrouvez les niveaux hiérarchiques, les codes d’entité et les indicateurs utilisés dans toutes les vues.',
    canvasLabel: 'Exemple de lecture'
  },
  'par-direction': {
    eyebrow: 'Niveau stratégique',
    title: 'Organigramme par direction',
    description:
      'Une lecture synthétique de la gouvernance et des directions directement rattachées à la direction générale.',
    canvasLabel: 'Direction générale et directions'
  },
  'par-structure': {
    eyebrow: 'Niveau organisationnel',
    title: 'Organigramme par structure',
    description:
      'Explorez les rattachements entre directions, départements et services, sans le détail des occupants.',
    canvasLabel: 'Directions, départements et services'
  },
  'a-vide': {
    eyebrow: 'Version de travail',
    title: 'Organigramme à vide',
    description:
      'Préparez vos revues d’organisation avec les postes et les rattachements, sans afficher les noms des occupants.',
    canvasLabel: 'Structure anonymisée'
  },
  complet: {
    eyebrow: 'Référentiel consolidé',
    title: 'Organigramme complet',
    description:
      'Consultez la structure hiérarchique complète avec les responsables, les collaborateurs et les postes vacants.',
    canvasLabel: 'Structure et occupants'
  }
};

@Component({
  selector: 'app-org-chart',
  imports: [OrganizationChart, IconComponent],
  templateUrl: './org-chart.component.html',
  styleUrl: './org-chart.component.css'
})
export class OrgChartComponent {
  private readonly document = inject(DOCUMENT);

  readonly viewId = input<string>('complet');

  protected readonly organization = ORGANIZATION_CHART;
  protected readonly query = signal('');
  protected readonly collapsedKeys = signal<OrganizationChartNodeKeys>({});

  protected readonly activeView = computed<OrgChartView>(() => {
    switch (this.viewId()) {
      case 'legende':
      case 'par-direction':
      case 'par-structure':
      case 'a-vide':
      case 'complet':
        return this.viewId() as OrgChartView;
      default:
        return 'complet';
    }
  });

  protected readonly presentation = computed(
    () => VIEW_PRESENTATIONS[this.activeView()]
  );

  protected readonly statistics = computed(() => {
    const units = this.flattenUnits(this.organization);
    const members = units.flatMap((unit) => [unit.leader, ...unit.members]);

    return [
      {
        label: 'Entités',
        value: units.length.toString().padStart(2, '0'),
        detail: 'Tous niveaux confondus'
      },
      {
        label: 'Directions',
        value: this.organization.children.length.toString().padStart(2, '0'),
        detail: 'Rattachées à la DG'
      },
      {
        label: 'Occupants',
        value: members
          .filter((member) => !this.memberIsVacant(member))
          .length.toString()
          .padStart(2, '0'),
        detail: 'Identifiés dans la vue'
      },
      {
        label: 'Postes vacants',
        value: this.organization.vacancies.toString().padStart(2, '0'),
        detail: 'À pourvoir'
      }
    ] as const;
  });

  protected readonly legendItems: readonly OrgLegendItem[] = [
    {
      className: 'org-legend-card__sample--governance',
      title: 'Gouvernance',
      description: 'Sommet de la hiérarchie et instance de rattachement principale.'
    },
    {
      className: 'org-legend-card__sample--direction',
      title: 'Direction',
      description: 'Périmètre stratégique rattaché directement à la direction générale.'
    },
    {
      className: 'org-legend-card__sample--structure',
      title: 'Département ou service',
      description: 'Structure opérationnelle rattachée à une direction.'
    },
    {
      className: 'org-legend-card__sample--vacancy',
      title: 'Poste vacant',
      description: 'Poste budgété sans occupant identifié dans le référentiel.'
    }
  ];

  protected readonly chartNodes = computed<OrgChartNode<OrgChartCardData>[]>(() => {
    if (this.activeView() === 'legende') {
      return [this.buildLegendTree()];
    }

    return [
      this.buildUnitNode(
        this.organization,
        0,
        this.optionsForView(this.activeView())
      )
    ];
  });

  protected readonly highlightedNodeKeys = computed(() => {
    const query = this.normalizedQuery();
    const matches = new Set<string>();

    if (!query) {
      return matches;
    }

    this.visitNodes(this.chartNodes(), (node) => {
      const data = node.data;

      if (data && this.cardMatchesQuery(data, query) && node.key) {
        matches.add(node.key);
      }
    });

    return matches;
  });

  protected readonly matchCount = computed(() => this.highlightedNodeKeys().size);

  private readonly resetOnViewChange = effect(() => {
    this.activeView();

    untracked(() => {
      this.query.set('');
      this.collapsedKeys.set({});
    });
  });

  protected updateQuery(event: Event): void {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      this.query.set(target.value);

      if (target.value.trim()) {
        this.expandAll();
      }
    }
  }

  protected clearSearch(): void {
    this.query.set('');
  }

  protected updateCollapsedKeys(keys: OrganizationChartNodeKeys | null): void {
    this.collapsedKeys.set(keys ?? {});
  }

  protected expandAll(): void {
    this.collapsedKeys.set({});
  }

  protected collapseAll(): void {
    const keys: OrganizationChartNodeKeys = {};

    this.visitNodes(this.chartNodes(), (node) => {
      if (node.key && node.children?.length) {
        keys[node.key] = true;
      }
    });

    this.collapsedKeys.set(keys);
  }

  protected printOrganization(): void {
    this.document.defaultView?.print();
  }

  protected nodeIsHighlighted(node: OrgChartNode<OrgChartCardData>): boolean {
    return Boolean(node.key && this.highlightedNodeKeys().has(node.key));
  }

  protected kindLabel(kind: OrgUnit['kind']): string {
    switch (kind) {
      case 'gouvernance':
        return 'Gouvernance';
      case 'direction':
        return 'Direction';
      case 'département':
        return 'Département';
      case 'service':
        return 'Service';
    }
  }

  protected peopleSummary(data: OrgChartCardData): string {
    const count = data.people.length;

    if (!count) {
      return 'Vue structurelle';
    }

    return `${count.toString().padStart(2, '0')} poste${count > 1 ? 's' : ''} affiché${count > 1 ? 's' : ''}`;
  }

  private optionsForView(view: OrgChartView): OrgChartBuildOptions {
    switch (view) {
      case 'par-direction':
        return { maximumDepth: 1, peopleMode: 'leader' };
      case 'par-structure':
        return { maximumDepth: Number.POSITIVE_INFINITY, peopleMode: 'none' };
      case 'a-vide':
        return { maximumDepth: Number.POSITIVE_INFINITY, peopleMode: 'anonymous' };
      case 'complet':
        return { maximumDepth: Number.POSITIVE_INFINITY, peopleMode: 'all' };
      case 'legende':
        return { maximumDepth: 2, peopleMode: 'none' };
    }
  }

  private buildLegendTree(): OrgChartNode<OrgChartCardData> {
    const direction = this.organization.children[0];
    const structure = direction?.children[0];
    const root = this.buildUnitNode(
      this.organization,
      0,
      { maximumDepth: 0, peopleMode: 'none' }
    );

    if (!direction) {
      return root;
    }

    const directionNode = this.buildUnitNode(
      direction,
      1,
      { maximumDepth: 1, peopleMode: 'none' }
    );

    if (structure) {
      directionNode.children = [
        this.buildUnitNode(
          structure,
          2,
          { maximumDepth: 2, peopleMode: 'none' }
        )
      ];
      directionNode.leaf = false;
      directionNode.collapsible = true;
    }

    root.children = [directionNode];
    root.leaf = false;
    root.collapsible = true;

    return root;
  }

  private buildUnitNode(
    unit: OrgUnit,
    depth: number,
    options: OrgChartBuildOptions
  ): OrgChartNode<OrgChartCardData> {
    const children =
      depth < options.maximumDepth
        ? unit.children.map((child) =>
            this.buildUnitNode(child, depth + 1, options)
          )
        : [];

    return {
      key: unit.id,
      label: unit.name,
      data: {
        id: unit.id,
        name: unit.name,
        code: unit.code,
        kind: unit.kind,
        depth,
        headcount: unit.headcount,
        vacancies: unit.vacancies,
        people: this.peopleFor(unit, options.peopleMode)
      },
      children,
      leaf: children.length === 0,
      collapsible: children.length > 0
    };
  }

  private peopleFor(unit: OrgUnit, mode: PeopleMode): readonly OrgPersonCard[] {
    if (mode === 'none') {
      return [];
    }

    const members = mode === 'leader' ? [unit.leader] : [unit.leader, ...unit.members];

    return members.map((member) => this.personCard(member, mode === 'anonymous'));
  }

  private personCard(member: OrgMember, anonymized: boolean): OrgPersonCard {
    const vacant = this.memberIsVacant(member);
    const name = anonymized
      ? vacant
        ? 'Poste à pourvoir'
        : 'Occupant non affiché'
      : member.name;

    return {
      id: member.id,
      name,
      role: member.role,
      initials: anonymized || vacant ? '—' : this.initialsFor(member.name),
      vacant
    };
  }

  private initialsFor(name: string): string {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.slice(0, 1).toLocaleUpperCase('fr'))
      .join('');
  }

  private memberIsVacant(member: OrgMember): boolean {
    return member.name.toLocaleLowerCase('fr').includes('vacant');
  }

  private normalizedQuery(): string {
    return this.query().trim().toLocaleLowerCase('fr');
  }

  private cardMatchesQuery(data: OrgChartCardData, query: string): boolean {
    return [
      data.name,
      data.code,
      this.kindLabel(data.kind),
      ...data.people.flatMap((person) => [person.name, person.role])
    ]
      .join(' ')
      .toLocaleLowerCase('fr')
      .includes(query);
  }

  private visitNodes(
    nodes: readonly OrgChartNode<OrgChartCardData>[],
    visitor: (node: OrgChartNode<OrgChartCardData>) => void
  ): void {
    for (const node of nodes) {
      visitor(node);

      if (node.children?.length) {
        this.visitNodes(node.children, visitor);
      }
    }
  }

  private flattenUnits(root: OrgUnit): readonly OrgUnit[] {
    return [root, ...root.children.flatMap((child) => this.flattenUnits(child))];
  }
}
