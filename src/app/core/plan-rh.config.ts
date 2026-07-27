export type ModuleId =
  | 'organisation'
  | 'capital-humain'
  | 'operations-rh'
  | 'organigramme'
  | 'reporting'
  | 'suivi-planification'
  | 'supervision'
  | 'administration';

export type IconName =
  | 'organisation'
  | 'people'
  | 'operations'
  | 'orgchart'
  | 'reporting'
  | 'planning'
  | 'supervision'
  | 'settings'
  | 'search'
  | 'bell'
  | 'arrow'
  | 'home'
  | 'menu'
  | 'plus'
  | 'filter'
  | 'download'
  | 'close'
  | 'more'
  | 'refresh'
  | 'file'
  | 'eye'
  | 'printer'
  | 'trend'
  | 'calendar'
  | 'check';

export interface ModuleMenuItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface ModuleDefinition {
  readonly id: ModuleId;
  readonly title: string;
  readonly kicker: string;
  readonly description: string;
  readonly icon: IconName;
  readonly items: readonly ModuleMenuItem[];
}

export interface TableColumn {
  readonly key: string;
  readonly label: string;
}

export interface ModuleDataset {
  readonly columns: readonly TableColumn[];
  readonly rows: readonly Readonly<Record<string, string>>[];
  readonly metrics: readonly {
    readonly id?: string;
    readonly label: string;
    readonly value: string;
    readonly detail: string;
    readonly tone: 'green' | 'bronze' | 'neutral';
    readonly filter?: {
      readonly columnKey: string;
      readonly value: string;
    };
  }[];
}

export const MODULES: readonly ModuleDefinition[] = [
  {
    id: 'organisation',
    title: 'Organisation',
    kicker: 'Architecture RH',
    description: 'Structurez les responsabilités, les rattachements et les postes de votre organisation.',
    icon: 'organisation',
    items: [
      { id: 'directions', title: 'Directions', description: 'Pilotez les directions et leurs périmètres de responsabilité.' },
      { id: 'structures', title: 'Structures', description: 'Cartographiez les entités et les liens hiérarchiques.' },
      { id: 'postes', title: 'Postes', description: 'Suivez le référentiel des postes et leur occupation.' }
    ]
  },
  {
    id: 'capital-humain',
    title: 'Capital Humain',
    kicker: 'Collaborateurs',
    description: 'Centralisez les contrats, profils et informations essentielles de vos agents.',
    icon: 'people',
    items: [
      { id: 'types-contrats', title: 'Types de contrats', description: 'Gérez le catalogue des cadres contractuels.' },
      { id: 'agents', title: 'Agents', description: 'Consultez et administrez les dossiers collaborateurs.' }
    ]
  },
  {
    id: 'operations-rh',
    title: 'Opérations RH',
    kicker: 'Cycle de vie',
    description: 'Orchestrez chaque événement du parcours collaborateur avec une traçabilité complète.',
    icon: 'operations',
    items: [
      { id: 'formations', title: 'Mise en formation', description: 'Planifiez et suivez les départs en formation.' },
      { id: 'mouvements', title: 'Mouvement', description: 'Pilotez les mobilités et changements d’affectation.' },
      { id: 'sorties', title: 'Sortie', description: 'Sécurisez les processus de départ des agents.' },
      { id: 'entrees', title: 'Entrée', description: 'Suivez les recrutements et prises de poste.' }
    ]
  },
  {
    id: 'organigramme',
    title: 'Organigramme',
    kicker: 'Vision hiérarchique',
    description: 'Explorez les lignes managériales et la répartition des effectifs en un coup d’œil.',
    icon: 'orgchart',
    items: [
      { id: 'legende', title: 'Légende', description: 'Comprenez les codes visuels et les niveaux de l’organigramme.' },
      { id: 'par-direction', title: 'Par direction', description: 'Consultez la gouvernance et les directions de premier niveau.' },
      { id: 'par-structure', title: 'Par structure', description: 'Explorez les directions, départements et services.' },
      { id: 'a-vide', title: 'À vide', description: 'Visualisez les postes et rattachements sans les noms des occupants.' },
      { id: 'complet', title: 'Complet', description: 'Affichez la structure complète avec les occupants et les postes.' }
    ]
  },
  {
    id: 'reporting',
    title: 'Reporting',
    kicker: 'Aide à la décision',
    description: 'Transformez vos données RH en indicateurs fiables, lisibles et immédiatement actionnables.',
    icon: 'reporting',
    items: [
      { id: 'effectifs', title: 'État des effectifs', description: 'Analysez la population par entité et par statut.' },
      { id: 'ecarts', title: 'Analyse des écarts', description: 'Comparez les ressources réelles aux besoins cibles.' },
      { id: 'alertes', title: 'Alertes', description: 'Identifiez les seuils et situations nécessitant une action.' }
    ]
  },
  {
    id: 'suivi-planification',
    title: 'Suivi & Planification',
    kicker: 'Anticipation',
    description: 'Cadrez la supervision, priorisez les alertes et coordonnez les plans d’actions.',
    icon: 'planning',
    items: [
      { id: 'profils-supervision', title: 'Profil de supervision', description: 'Définissez les périmètres et règles de supervision.' },
      { id: 'alertes-alarmes', title: 'Alertes et alarmes', description: 'Qualifiez les événements et leur criticité.' },
      { id: 'plans-actions', title: 'Plan d’actions', description: 'Suivez les actions, responsables et échéances.' }
    ]
  },
  {
    id: 'supervision',
    title: 'Supervision',
    kicker: 'Disponibilité',
    description: 'Surveillez les nœuds, services et accès qui soutiennent le fonctionnement de Plan RH.',
    icon: 'supervision',
    items: [
      { id: 'noeuds', title: 'Nœuds', description: 'Contrôlez la disponibilité des points de supervision.' },
      { id: 'services', title: 'Services', description: 'Suivez l’état et la performance des services.' },
      { id: 'journal-acces', title: 'Journal d’accès', description: 'Consultez l’historique des connexions et actions.' }
    ]
  },
  {
    id: 'administration',
    title: 'Administration',
    kicker: 'Paramétrage',
    description: 'Maîtrisez les accès, les intégrations et les paramètres structurants de la plateforme.',
    icon: 'settings',
    items: [
      { id: 'profils-habilitations', title: 'Profils et habilitation', description: 'Administrez les rôles et droits fonctionnels.' },
      { id: 'integrations', title: 'Intégrations', description: 'Configurez les échanges avec le système d’information.' },
      { id: 'utilisateurs', title: 'Utilisateurs', description: 'Gérez les comptes et leurs périmètres d’accès.' }
    ]
  }
] as const;

export const MODULE_DATASETS: Readonly<Record<ModuleId, ModuleDataset>> = {
  organisation: {
    metrics: [
      { label: 'Directions actives', value: '08', detail: '+1 cette année', tone: 'green' },
      { label: 'Structures', value: '34', detail: '100 % rattachées', tone: 'bronze' },
      { label: 'Postes ouverts', value: '17', detail: 'sur 286 postes', tone: 'neutral' }
    ],
    columns: [
      { key: 'code', label: 'Code' },
      { key: 'libelle', label: 'Libellé' },
      { key: 'responsable', label: 'Responsable' },
      { key: 'effectif', label: 'Effectif' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'DG-001', libelle: 'Direction générale', responsable: 'Aïcha Benali', effectif: '24', statut: 'Actif' },
      { code: 'DCH-002', libelle: 'Capital humain', responsable: 'Marc Koffi', effectif: '18', statut: 'Actif' },
      { code: 'DFI-003', libelle: 'Finance & achats', responsable: 'Léa Moreau', effectif: '31', statut: 'Actif' },
      { code: 'DOT-004', libelle: 'Opérations & terrain', responsable: 'Nadia Diop', effectif: '96', statut: 'Actif' },
      { code: 'DSI-005', libelle: 'Systèmes d’information', responsable: 'Paul Mensah', effectif: '42', statut: 'Révision' }
    ]
  },
  'capital-humain': {
    metrics: [
      { label: 'Agents actifs', value: '2 478', detail: '+3,2 % sur 12 mois', tone: 'green' },
      { label: 'CDI', value: '81 %', detail: '2 007 agents', tone: 'bronze' },
      { label: 'Dossiers à compléter', value: '23', detail: '−8 cette semaine', tone: 'neutral' }
    ],
    columns: [
      { key: 'matricule', label: 'Matricule' },
      { key: 'agent', label: 'Agent' },
      { key: 'poste', label: 'Poste' },
      { key: 'contrat', label: 'Contrat' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { matricule: 'RH-02481', agent: 'Sonia Diallo', poste: 'Responsable recrutement', contrat: 'CDI', statut: 'Actif' },
      { matricule: 'RH-02463', agent: 'Mathieu Laurent', poste: 'Analyste RH', contrat: 'CDI', statut: 'Actif' },
      { matricule: 'RH-02452', agent: 'Imane Saïdi', poste: 'Chargée de formation', contrat: 'CDD', statut: 'Actif' },
      { matricule: 'RH-02431', agent: 'Thomas N’Guessan', poste: 'Contrôleur de gestion', contrat: 'CDI', statut: 'En congé' },
      { matricule: 'RH-02419', agent: 'Elena Rossi', poste: 'HR business partner', contrat: 'CDI', statut: 'Actif' }
    ]
  },
  'operations-rh': {
    metrics: [
      { label: 'Opérations en cours', value: '46', detail: '12 à valider', tone: 'green' },
      { label: 'Délai moyen', value: '3,8 j', detail: '−0,6 j ce mois', tone: 'bronze' },
      { label: 'Mouvements ce mois', value: '19', detail: 'dont 7 mobilités', tone: 'neutral' }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'agent', label: 'Agent' },
      { key: 'operation', label: 'Opération' },
      { key: 'date', label: 'Date d’effet' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'OP-2026-184', agent: 'Mariam Sow', operation: 'Mise en formation', date: '28 juil. 2026', statut: 'Validé' },
      { reference: 'OP-2026-179', agent: 'Louis Bernard', operation: 'Mouvement interne', date: '01 août 2026', statut: 'À valider' },
      { reference: 'OP-2026-176', agent: 'Sarah El Idrissi', operation: 'Entrée', date: '04 août 2026', statut: 'En cours' },
      { reference: 'OP-2026-171', agent: 'Amadou Traoré', operation: 'Sortie', date: '31 juil. 2026', statut: 'Validé' },
      { reference: 'OP-2026-166', agent: 'Claire Martin', operation: 'Mise en formation', date: '12 août 2026', statut: 'En cours' }
    ]
  },
  organigramme: {
    metrics: [
      { label: 'Niveaux hiérarchiques', value: '06', detail: 'Référentiel à jour', tone: 'green' },
      { label: 'Managers', value: '186', detail: '7,5 % des effectifs', tone: 'bronze' },
      { label: 'Postes non rattachés', value: '04', detail: 'À régulariser', tone: 'neutral' }
    ],
    columns: [
      { key: 'entite', label: 'Entité' },
      { key: 'manager', label: 'Manager' },
      { key: 'rattachement', label: 'Rattachement' },
      { key: 'effectif', label: 'Effectif' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { entite: 'Direction générale', manager: 'Aïcha Benali', rattachement: 'Conseil d’administration', effectif: '24', statut: 'Complet' },
      { entite: 'Capital humain', manager: 'Marc Koffi', rattachement: 'Direction générale', effectif: '18', statut: 'Complet' },
      { entite: 'Finance & achats', manager: 'Léa Moreau', rattachement: 'Direction générale', effectif: '31', statut: 'Complet' },
      { entite: 'Opérations & terrain', manager: 'Nadia Diop', rattachement: 'Direction générale', effectif: '96', statut: 'À revoir' },
      { entite: 'Systèmes d’information', manager: 'Paul Mensah', rattachement: 'Direction générale', effectif: '42', statut: 'Complet' }
    ]
  },
  reporting: {
    metrics: [
      { label: 'Rapports disponibles', value: '18', detail: '5 favoris', tone: 'green' },
      { label: 'Qualité des données', value: '96,4 %', detail: '+1,8 pt', tone: 'bronze' },
      { label: 'Alertes ouvertes', value: '12', detail: '3 prioritaires', tone: 'neutral' }
    ],
    columns: [
      { key: 'rapport', label: 'Rapport' },
      { key: 'periode', label: 'Période' },
      { key: 'generation', label: 'Dernière génération' },
      { key: 'format', label: 'Format' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { rapport: 'État consolidé des effectifs', periode: 'Juillet 2026', generation: '24 juil. à 08:30', format: 'PDF · XLSX', statut: 'Disponible' },
      { rapport: 'Écarts postes / ressources', periode: 'T3 2026', generation: '23 juil. à 17:10', format: 'PDF', statut: 'Disponible' },
      { rapport: 'Mobilité interne', periode: 'S1 2026', generation: '22 juil. à 11:45', format: 'XLSX', statut: 'Disponible' },
      { rapport: 'Alertes contractuelles', periode: 'Août 2026', generation: '24 juil. à 07:00', format: 'PDF · CSV', statut: 'Attention' },
      { rapport: 'Plan de formation', periode: '2026', generation: '20 juil. à 15:20', format: 'PDF', statut: 'Brouillon' }
    ]
  },
  'suivi-planification': {
    metrics: [
      { label: 'Actions en cours', value: '38', detail: '72 % dans les délais', tone: 'green' },
      { label: 'Échéances proches', value: '09', detail: 'sur les 7 prochains jours', tone: 'bronze' },
      { label: 'Alertes critiques', value: '03', detail: 'Prise en charge requise', tone: 'neutral' }
    ],
    columns: [
      { key: 'action', label: 'Action' },
      { key: 'pilote', label: 'Pilote' },
      { key: 'echeance', label: 'Échéance' },
      { key: 'progression', label: 'Progression' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { action: 'Finaliser la revue des postes', pilote: 'Sonia Diallo', echeance: '29 juil. 2026', progression: '80 %', statut: 'En cours' },
      { action: 'Régulariser les rattachements', pilote: 'Marc Koffi', echeance: '31 juil. 2026', progression: '55 %', statut: 'En cours' },
      { action: 'Clôturer le plan de formation', pilote: 'Imane Saïdi', echeance: '05 août 2026', progression: '35 %', statut: 'Planifié' },
      { action: 'Actualiser les habilitations', pilote: 'Paul Mensah', echeance: '26 juil. 2026', progression: '90 %', statut: 'Prioritaire' },
      { action: 'Préparer le comité RH', pilote: 'Léa Moreau', echeance: '08 août 2026', progression: '20 %', statut: 'Planifié' }
    ]
  },
  supervision: {
    metrics: [
      { label: 'Disponibilité globale', value: '99,8 %', detail: 'sur 30 jours', tone: 'green' },
      { label: 'Services supervisés', value: '24', detail: '24 opérationnels', tone: 'bronze' },
      { label: 'Événements récents', value: '1 284', detail: 'sur 24 heures', tone: 'neutral' }
    ],
    columns: [
      { key: 'noeud', label: 'Nœud' },
      { key: 'service', label: 'Service' },
      { key: 'remontee', label: 'Dernière remontée' },
      { key: 'disponibilite', label: 'Disponibilité' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { noeud: 'PRH-PROD-01', service: 'API principale', remontee: 'Il y a 12 s', disponibilite: '99,99 %', statut: 'Opérationnel' },
      { noeud: 'PRH-PROD-02', service: 'Synchronisation SIRH', remontee: 'Il y a 38 s', disponibilite: '99,92 %', statut: 'Opérationnel' },
      { noeud: 'PRH-DATA-01', service: 'Entrepôt RH', remontee: 'Il y a 1 min', disponibilite: '99,84 %', statut: 'Opérationnel' },
      { noeud: 'PRH-JOBS-02', service: 'Génération reporting', remontee: 'Il y a 4 min', disponibilite: '98,70 %', statut: 'Surveillance' },
      { noeud: 'PRH-AUTH-01', service: 'Authentification', remontee: 'Il y a 8 s', disponibilite: '100 %', statut: 'Opérationnel' }
    ]
  },
  administration: {
    metrics: [
      { label: 'Utilisateurs actifs', value: '312', detail: '+8 ce mois', tone: 'green' },
      { label: 'Profils configurés', value: '14', detail: '6 profils métiers', tone: 'bronze' },
      { label: 'Intégrations actives', value: '07', detail: 'Toutes synchronisées', tone: 'neutral' }
    ],
    columns: [
      { key: 'utilisateur', label: 'Utilisateur' },
      { key: 'profil', label: 'Profil' },
      { key: 'connexion', label: 'Dernière connexion' },
      { key: 'perimetre', label: 'Périmètre' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { utilisateur: 'Aïcha Benali', profil: 'Direction générale', connexion: 'Aujourd’hui, 08:42', perimetre: 'Toutes directions', statut: 'Actif' },
      { utilisateur: 'Marc Koffi', profil: 'Administrateur RH', connexion: 'Aujourd’hui, 08:17', perimetre: 'Capital humain', statut: 'Actif' },
      { utilisateur: 'Sonia Diallo', profil: 'Gestionnaire RH', connexion: 'Hier, 17:51', perimetre: 'Recrutement', statut: 'Actif' },
      { utilisateur: 'Paul Mensah', profil: 'Superviseur technique', connexion: 'Aujourd’hui, 07:58', perimetre: 'Supervision', statut: 'Actif' },
      { utilisateur: 'Claire Martin', profil: 'Lecteur reporting', connexion: '18 juil. 2026', perimetre: 'Reporting', statut: 'Suspendu' }
    ]
  }
};

/**
 * Page-level mock data. Each screen keeps the same visual language while exposing
 * the fields and management signals that are useful for its business purpose.
 */
export const PAGE_DATASETS: Readonly<Record<string, ModuleDataset>> = {
  'organisation/directions': {
    metrics: [
      { id: 'all', label: 'Directions actives', value: '08', detail: '286 postes rattachés', tone: 'green' },
      {
        id: 'complete',
        label: 'Organisation complète',
        value: '06',
        detail: 'Direction et adjoints nommés',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Complet' }
      },
      {
        id: 'review',
        label: 'Sous revue',
        value: '02',
        detail: 'Rattachement à confirmer',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À revoir' }
      }
    ],
    columns: [
      { key: 'code', label: 'Code' },
      { key: 'direction', label: 'Direction' },
      { key: 'directeur', label: 'Directeur·rice' },
      { key: 'effectif', label: 'Effectif' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'DG', direction: 'Direction générale', directeur: 'Aïcha Benali', effectif: '24', statut: 'Complet' },
      { code: 'DCH', direction: 'Capital humain', directeur: 'Marc Koffi', effectif: '38', statut: 'Complet' },
      { code: 'DFI', direction: 'Finance & achats', directeur: 'Léa Moreau', effectif: '42', statut: 'Complet' },
      { code: 'DOT', direction: 'Opérations & terrain', directeur: 'Nadia Diop', effectif: '116', statut: 'À revoir' },
      { code: 'DSI', direction: 'Systèmes d’information', directeur: 'Paul Mensah', effectif: '46', statut: 'Complet' }
    ]
  },
  'organisation/structures': {
    metrics: [
      { id: 'all', label: 'Structures référencées', value: '34', detail: '8 directions · 26 unités', tone: 'green' },
      {
        id: 'operational',
        label: 'Unités opérationnelles',
        value: '18',
        detail: '53 % du référentiel',
        tone: 'bronze',
        filter: { columnKey: 'type', value: 'Unité opérationnelle' }
      },
      {
        id: 'pending',
        label: 'À régulariser',
        value: '04',
        detail: 'Rattachement incomplet',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À régulariser' }
      }
    ],
    columns: [
      { key: 'code', label: 'Code' },
      { key: 'structure', label: 'Structure' },
      { key: 'type', label: 'Type' },
      { key: 'rattachement', label: 'Rattachement' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'DCH-REC', structure: 'Recrutement & mobilité', type: 'Département', rattachement: 'Capital humain', statut: 'Actif' },
      { code: 'DOT-NORD', structure: 'Exploitation Nord', type: 'Unité opérationnelle', rattachement: 'Opérations & terrain', statut: 'Actif' },
      { code: 'DOT-SUD', structure: 'Exploitation Sud', type: 'Unité opérationnelle', rattachement: 'Opérations & terrain', statut: 'À régulariser' },
      { code: 'DSI-DATA', structure: 'Données & intégrations', type: 'Département', rattachement: 'Systèmes d’information', statut: 'Actif' },
      { code: 'DFI-ACH', structure: 'Achats & moyens généraux', type: 'Service', rattachement: 'Finance & achats', statut: 'Actif' }
    ]
  },
  'organisation/postes': {
    metrics: [
      { id: 'all', label: 'Postes au référentiel', value: '286', detail: '269 postes occupés', tone: 'green' },
      {
        id: 'vacant',
        label: 'Postes vacants',
        value: '17',
        detail: '6 postes prioritaires',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Vacant' }
      },
      {
        id: 'recruiting',
        label: 'En recrutement',
        value: '12',
        detail: 'Délai moyen : 31 jours',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Recrutement' }
      }
    ],
    columns: [
      { key: 'code', label: 'Code poste' },
      { key: 'poste', label: 'Intitulé' },
      { key: 'structure', label: 'Structure' },
      { key: 'categorie', label: 'Catégorie' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'P-0014', poste: 'Directeur des opérations', structure: 'Opérations & terrain', categorie: 'Cadre dirigeant', statut: 'Occupé' },
      { code: 'P-0087', poste: 'Responsable recrutement', structure: 'Capital humain', categorie: 'Cadre', statut: 'Occupé' },
      { code: 'P-0148', poste: 'Analyste données RH', structure: 'Données & intégrations', categorie: 'Cadre', statut: 'Recrutement' },
      { code: 'P-0212', poste: 'Superviseur de zone', structure: 'Exploitation Sud', categorie: 'Agent de maîtrise', statut: 'Vacant' },
      { code: 'P-0263', poste: 'Gestionnaire administratif', structure: 'Finance & achats', categorie: 'Employé', statut: 'Occupé' }
    ]
  },
  'capital-humain/types-contrats': {
    metrics: [
      { id: 'all', label: 'Types de contrats', value: '07', detail: 'Référentiel harmonisé', tone: 'green' },
      {
        id: 'permanent',
        label: 'Contrats permanents',
        value: '81 %',
        detail: '2 007 agents concernés',
        tone: 'bronze',
        filter: { columnKey: 'famille', value: 'Permanent' }
      },
      {
        id: 'review',
        label: 'À réviser',
        value: '01',
        detail: 'Échéance au 31 août',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À réviser' }
      }
    ],
    columns: [
      { key: 'code', label: 'Code' },
      { key: 'contrat', label: 'Type de contrat' },
      { key: 'famille', label: 'Famille' },
      { key: 'agents', label: 'Agents' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'CDI', contrat: 'Contrat à durée indéterminée', famille: 'Permanent', agents: '2 007', statut: 'Actif' },
      { code: 'CDD', contrat: 'Contrat à durée déterminée', famille: 'Temporaire', agents: '286', statut: 'Actif' },
      { code: 'STG', contrat: 'Convention de stage', famille: 'Apprentissage', agents: '42', statut: 'Actif' },
      { code: 'INT', contrat: 'Contrat d’intérim', famille: 'Temporaire', agents: '96', statut: 'À réviser' },
      { code: 'ALT', contrat: 'Contrat d’alternance', famille: 'Apprentissage', agents: '47', statut: 'Actif' }
    ]
  },
  'capital-humain/agents': {
    metrics: [
      {
        id: 'active',
        label: 'Agents actifs',
        value: '2 478',
        detail: '+3,2 % sur 12 mois',
        tone: 'green',
        filter: { columnKey: 'statut', value: 'Actif' }
      },
      {
        id: 'leave',
        label: 'Absences longues',
        value: '34',
        detail: '1,4 % des effectifs',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'En congé' }
      },
      {
        id: 'incomplete',
        label: 'Dossiers incomplets',
        value: '23',
        detail: '−8 cette semaine',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À compléter' }
      }
    ],
    columns: [
      { key: 'matricule', label: 'Matricule' },
      { key: 'agent', label: 'Agent' },
      { key: 'poste', label: 'Poste' },
      { key: 'contrat', label: 'Contrat' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { matricule: 'RH-02481', agent: 'Sonia Diallo', poste: 'Responsable recrutement', contrat: 'CDI', statut: 'Actif' },
      { matricule: 'RH-02463', agent: 'Mathieu Laurent', poste: 'Analyste RH', contrat: 'CDI', statut: 'Actif' },
      { matricule: 'RH-02452', agent: 'Imane Saïdi', poste: 'Chargée de formation', contrat: 'CDD', statut: 'À compléter' },
      { matricule: 'RH-02431', agent: 'Thomas N’Guessan', poste: 'Contrôleur de gestion', contrat: 'CDI', statut: 'En congé' },
      { matricule: 'RH-02419', agent: 'Elena Rossi', poste: 'HR business partner', contrat: 'CDI', statut: 'Actif' }
    ]
  },
  'operations-rh/formations': {
    metrics: [
      { id: 'all', label: 'Départs planifiés', value: '68', detail: 'Sur les 90 prochains jours', tone: 'green' },
      {
        id: 'approval',
        label: 'À valider',
        value: '12',
        detail: 'Budget engagé : 8,4 M',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'À valider' }
      },
      {
        id: 'running',
        label: 'En formation',
        value: '19',
        detail: '7 organismes partenaires',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'En cours' }
      }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'agent', label: 'Agent' },
      { key: 'formation', label: 'Formation' },
      { key: 'periode', label: 'Période' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'FOR-2026-184', agent: 'Mariam Sow', formation: 'Management d’équipe', periode: '28–30 juil. 2026', statut: 'Validé' },
      { reference: 'FOR-2026-179', agent: 'Louis Bernard', formation: 'Sécurité opérationnelle', periode: '1–5 août 2026', statut: 'À valider' },
      { reference: 'FOR-2026-176', agent: 'Sarah El Idrissi', formation: 'Analyse de données RH', periode: '4–12 août 2026', statut: 'En cours' },
      { reference: 'FOR-2026-171', agent: 'Amadou Traoré', formation: 'Conduite du changement', periode: '18–20 août 2026', statut: 'Planifié' },
      { reference: 'FOR-2026-166', agent: 'Claire Martin', formation: 'Droit social', periode: '2–4 sept. 2026', statut: 'À valider' }
    ]
  },
  'operations-rh/mouvements': {
    metrics: [
      { id: 'all', label: 'Mouvements ce mois', value: '19', detail: '7 mobilités internes', tone: 'green' },
      {
        id: 'pending',
        label: 'En attente d’effet',
        value: '08',
        detail: 'Dans les 30 prochains jours',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Programmé' }
      },
      {
        id: 'approval',
        label: 'Arbitrages requis',
        value: '03',
        detail: 'Comité du 29 juillet',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À valider' }
      }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'agent', label: 'Agent' },
      { key: 'mouvement', label: 'Mouvement' },
      { key: 'destination', label: 'Destination' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'MVT-2026-091', agent: 'Aminata Coulibaly', mouvement: 'Promotion', destination: 'Responsable paie', statut: 'Validé' },
      { reference: 'MVT-2026-088', agent: 'Mathieu Laurent', mouvement: 'Mobilité interne', destination: 'Contrôle de gestion', statut: 'Programmé' },
      { reference: 'MVT-2026-084', agent: 'Yao Kouamé', mouvement: 'Mutation', destination: 'Exploitation Nord', statut: 'À valider' },
      { reference: 'MVT-2026-079', agent: 'Nora Bensaïd', mouvement: 'Changement de poste', destination: 'Données & intégrations', statut: 'Programmé' },
      { reference: 'MVT-2026-072', agent: 'Jean Morel', mouvement: 'Détachement', destination: 'Direction générale', statut: 'Validé' }
    ]
  },
  'operations-rh/sorties': {
    metrics: [
      { id: 'all', label: 'Sorties prévues', value: '14', detail: 'Sur les 60 prochains jours', tone: 'green' },
      {
        id: 'checklist',
        label: 'Dossiers à clôturer',
        value: '05',
        detail: 'Solde ou matériel en attente',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'À clôturer' }
      },
      {
        id: 'notice',
        label: 'Préavis en cours',
        value: '07',
        detail: 'Durée moyenne : 41 jours',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Préavis' }
      }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'agent', label: 'Agent' },
      { key: 'motif', label: 'Motif' },
      { key: 'date', label: 'Date de sortie' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'SOR-2026-042', agent: 'Alain Dupont', motif: 'Départ volontaire', date: '31 juil. 2026', statut: 'Préavis' },
      { reference: 'SOR-2026-039', agent: 'Maya Keita', motif: 'Fin de CDD', date: '5 août 2026', statut: 'À clôturer' },
      { reference: 'SOR-2026-036', agent: 'Éric Fontaine', motif: 'Retraite', date: '31 août 2026', statut: 'Préavis' },
      { reference: 'SOR-2026-031', agent: 'Lucie Kamara', motif: 'Mobilité externe', date: '15 juil. 2026', statut: 'Clôturé' },
      { reference: 'SOR-2026-028', agent: 'Karim Haddad', motif: 'Fin de mission', date: '30 juil. 2026', statut: 'À clôturer' }
    ]
  },
  'operations-rh/entrees': {
    metrics: [
      { id: 'all', label: 'Arrivées planifiées', value: '22', detail: 'Sur les 45 prochains jours', tone: 'green' },
      {
        id: 'onboarding',
        label: 'Parcours en cours',
        value: '11',
        detail: '82 % des étapes réalisées',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Onboarding' }
      },
      {
        id: 'blocked',
        label: 'Dossiers bloqués',
        value: '03',
        detail: 'Pièces justificatives requises',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À compléter' }
      }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'candidat', label: 'Nouvel agent' },
      { key: 'poste', label: 'Poste' },
      { key: 'date', label: 'Prise de poste' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'ENT-2026-063', candidat: 'Sofia Amani', poste: 'Analyste données RH', date: '1 août 2026', statut: 'Onboarding' },
      { reference: 'ENT-2026-059', candidat: 'David Okoro', poste: 'Superviseur de zone', date: '4 août 2026', statut: 'À compléter' },
      { reference: 'ENT-2026-055', candidat: 'Inès Laurent', poste: 'Juriste social', date: '12 août 2026', statut: 'Validé' },
      { reference: 'ENT-2026-051', candidat: 'Oumar Diallo', poste: 'Technicien support', date: '18 août 2026', statut: 'Onboarding' },
      { reference: 'ENT-2026-048', candidat: 'Clara Rossi', poste: 'Acheteuse', date: '2 sept. 2026', statut: 'À compléter' }
    ]
  },
  'reporting/effectifs': {
    metrics: [
      { id: 'all', label: 'Effectif total', value: '2 478', detail: '+76 agents sur 12 mois', tone: 'green' },
      {
        id: 'growth',
        label: 'Directions en croissance',
        value: '05',
        detail: 'Variation supérieure à 2 %',
        tone: 'bronze',
        filter: { columnKey: 'tendance', value: 'Hausse' }
      },
      {
        id: 'attention',
        label: 'Sous le seuil cible',
        value: '02',
        detail: 'Écart supérieur à 5 postes',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Attention' }
      }
    ],
    columns: [
      { key: 'direction', label: 'Direction' },
      { key: 'effectif', label: 'Effectif réel' },
      { key: 'cible', label: 'Cible' },
      { key: 'tendance', label: 'Tendance' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { direction: 'Opérations & terrain', effectif: '1 096', cible: '1 110', tendance: 'Hausse', statut: 'Attention' },
      { direction: 'Capital humain', effectif: '238', cible: '235', tendance: 'Stable', statut: 'Conforme' },
      { direction: 'Finance & achats', effectif: '342', cible: '340', tendance: 'Hausse', statut: 'Conforme' },
      { direction: 'Systèmes d’information', effectif: '426', cible: '418', tendance: 'Hausse', statut: 'Conforme' },
      { direction: 'Direction générale', effectif: '116', cible: '120', tendance: 'Stable', statut: 'Attention' }
    ]
  },
  'reporting/ecarts': {
    metrics: [
      { id: 'all', label: 'Écart global', value: '−32', detail: '98,7 % de couverture', tone: 'green' },
      {
        id: 'critical',
        label: 'Écarts critiques',
        value: '04',
        detail: 'Impact opérationnel élevé',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Critique' }
      },
      {
        id: 'surplus',
        label: 'Postes en sureffectif',
        value: '11',
        detail: 'Réallocation possible',
        tone: 'neutral',
        filter: { columnKey: 'nature', value: 'Sureffectif' }
      }
    ],
    columns: [
      { key: 'structure', label: 'Structure' },
      { key: 'besoin', label: 'Besoin cible' },
      { key: 'reel', label: 'Ressources' },
      { key: 'nature', label: 'Nature' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { structure: 'Exploitation Sud', besoin: '184', reel: '171', nature: 'Déficit', statut: 'Critique' },
      { structure: 'Support utilisateurs', besoin: '36', reel: '31', nature: 'Déficit', statut: 'À surveiller' },
      { structure: 'Administration RH', besoin: '28', reel: '32', nature: 'Sureffectif', statut: 'À réallouer' },
      { structure: 'Achats', besoin: '21', reel: '23', nature: 'Sureffectif', statut: 'Conforme' },
      { structure: 'Données & intégrations', besoin: '42', reel: '35', nature: 'Déficit', statut: 'Critique' }
    ]
  },
  'reporting/alertes': {
    metrics: [
      { id: 'all', label: 'Alertes ouvertes', value: '12', detail: '3 nouvelles aujourd’hui', tone: 'green' },
      {
        id: 'critical',
        label: 'Priorité critique',
        value: '03',
        detail: 'Délai de traitement : 4 h',
        tone: 'bronze',
        filter: { columnKey: 'priorite', value: 'Critique' }
      },
      {
        id: 'late',
        label: 'Hors délai',
        value: '02',
        detail: 'Escalade automatique activée',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'En retard' }
      }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'alerte', label: 'Alerte' },
      { key: 'perimetre', label: 'Périmètre' },
      { key: 'priorite', label: 'Priorité' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'ALT-0842', alerte: 'Sous-effectif persistant', perimetre: 'Exploitation Sud', priorite: 'Critique', statut: 'En retard' },
      { reference: 'ALT-0839', alerte: 'Échéance de contrat', perimetre: 'Capital humain', priorite: 'Haute', statut: 'En cours' },
      { reference: 'ALT-0834', alerte: 'Poste sans rattachement', perimetre: 'Organisation', priorite: 'Moyenne', statut: 'Ouvert' },
      { reference: 'ALT-0828', alerte: 'Habilitation excessive', perimetre: 'Administration', priorite: 'Critique', statut: 'En cours' },
      { reference: 'ALT-0821', alerte: 'Dossier agent incomplet', perimetre: 'Capital humain', priorite: 'Basse', statut: 'Ouvert' }
    ]
  },
  'suivi-planification/profils-supervision': {
    metrics: [
      { id: 'all', label: 'Profils actifs', value: '14', detail: '8 profils métiers', tone: 'green' },
      {
        id: 'broad',
        label: 'Périmètres étendus',
        value: '04',
        detail: 'Revue trimestrielle requise',
        tone: 'bronze',
        filter: { columnKey: 'perimetre', value: 'Global' }
      },
      {
        id: 'review',
        label: 'À recertifier',
        value: '03',
        detail: 'Avant le 15 août',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À recertifier' }
      }
    ],
    columns: [
      { key: 'code', label: 'Code profil' },
      { key: 'profil', label: 'Profil' },
      { key: 'perimetre', label: 'Périmètre' },
      { key: 'titulaires', label: 'Titulaires' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'SUP-RH', profil: 'Superviseur RH', perimetre: 'Global', titulaires: '8', statut: 'Actif' },
      { code: 'SUP-OPS', profil: 'Superviseur opérations', perimetre: 'Opérations & terrain', titulaires: '24', statut: 'Actif' },
      { code: 'SUP-DIR', profil: 'Direction métier', perimetre: 'Global', titulaires: '7', statut: 'À recertifier' },
      { code: 'SUP-LOC', profil: 'Responsable local', perimetre: 'Structure', titulaires: '36', statut: 'Actif' },
      { code: 'SUP-AUD', profil: 'Auditeur', perimetre: 'Lecture seule', titulaires: '5', statut: 'À recertifier' }
    ]
  },
  'suivi-planification/alertes-alarmes': {
    metrics: [
      { id: 'all', label: 'Événements actifs', value: '21', detail: '−6 depuis hier', tone: 'green' },
      {
        id: 'alarm',
        label: 'Alarmes critiques',
        value: '03',
        detail: 'Accusé requis',
        tone: 'bronze',
        filter: { columnKey: 'criticite', value: 'Critique' }
      },
      {
        id: 'unassigned',
        label: 'Sans responsable',
        value: '04',
        detail: 'Affectation automatique en attente',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Non affecté' }
      }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'evenement', label: 'Événement' },
      { key: 'criticite', label: 'Criticité' },
      { key: 'responsable', label: 'Responsable' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'ALM-1264', evenement: 'Écart de couverture critique', criticite: 'Critique', responsable: 'Nadia Diop', statut: 'Pris en charge' },
      { reference: 'ALT-1259', evenement: 'Contrats arrivant à échéance', criticite: 'Haute', responsable: 'Marc Koffi', statut: 'En cours' },
      { reference: 'ALM-1251', evenement: 'Service de synchronisation lent', criticite: 'Critique', responsable: '—', statut: 'Non affecté' },
      { reference: 'ALT-1247', evenement: 'Retard plan d’action', criticite: 'Moyenne', responsable: 'Léa Moreau', statut: 'En cours' },
      { reference: 'ALT-1238', evenement: 'Profil à recertifier', criticite: 'Basse', responsable: '—', statut: 'Non affecté' }
    ]
  },
  'suivi-planification/plans-actions': {
    metrics: [
      { id: 'all', label: 'Actions en cours', value: '38', detail: '72 % dans les délais', tone: 'green' },
      {
        id: 'soon',
        label: 'Échéances proches',
        value: '09',
        detail: 'Sur les 7 prochains jours',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'À échéance' }
      },
      {
        id: 'late',
        label: 'Actions en retard',
        value: '05',
        detail: '2 escalades déclenchées',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'En retard' }
      }
    ],
    columns: [
      { key: 'reference', label: 'Référence' },
      { key: 'action', label: 'Action' },
      { key: 'pilote', label: 'Pilote' },
      { key: 'echeance', label: 'Échéance' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { reference: 'PAC-2026-118', action: 'Finaliser la revue des postes', pilote: 'Sonia Diallo', echeance: '29 juil. 2026', statut: 'À échéance' },
      { reference: 'PAC-2026-112', action: 'Régulariser les rattachements', pilote: 'Marc Koffi', echeance: '22 juil. 2026', statut: 'En retard' },
      { reference: 'PAC-2026-107', action: 'Clôturer le plan de formation', pilote: 'Imane Saïdi', echeance: '5 août 2026', statut: 'En cours' },
      { reference: 'PAC-2026-099', action: 'Actualiser les habilitations', pilote: 'Paul Mensah', echeance: '26 juil. 2026', statut: 'À échéance' },
      { reference: 'PAC-2026-094', action: 'Préparer le comité RH', pilote: 'Léa Moreau', echeance: '8 août 2026', statut: 'Planifié' }
    ]
  },
  'supervision/noeuds': {
    metrics: [
      { id: 'all', label: 'Nœuds supervisés', value: '12', detail: '3 environnements', tone: 'green' },
      {
        id: 'online',
        label: 'Disponibles',
        value: '11',
        detail: '99,97 % sur 24 heures',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Opérationnel' }
      },
      {
        id: 'watch',
        label: 'Sous surveillance',
        value: '01',
        detail: 'Charge mémoire élevée',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Surveillance' }
      }
    ],
    columns: [
      { key: 'noeud', label: 'Nœud' },
      { key: 'environnement', label: 'Environnement' },
      { key: 'adresse', label: 'Adresse' },
      { key: 'remontee', label: 'Dernière remontée' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { noeud: 'PRH-PROD-01', environnement: 'Production', adresse: '10.24.8.11', remontee: 'Il y a 12 s', statut: 'Opérationnel' },
      { noeud: 'PRH-PROD-02', environnement: 'Production', adresse: '10.24.8.12', remontee: 'Il y a 38 s', statut: 'Opérationnel' },
      { noeud: 'PRH-DATA-01', environnement: 'Production', adresse: '10.24.9.21', remontee: 'Il y a 1 min', statut: 'Opérationnel' },
      { noeud: 'PRH-JOBS-02', environnement: 'Production', adresse: '10.24.9.32', remontee: 'Il y a 4 min', statut: 'Surveillance' },
      { noeud: 'PRH-REC-01', environnement: 'Recette', adresse: '10.25.8.10', remontee: 'Il y a 22 s', statut: 'Opérationnel' }
    ]
  },
  'supervision/services': {
    metrics: [
      { id: 'all', label: 'Services suivis', value: '24', detail: 'Sur 12 nœuds', tone: 'green' },
      {
        id: 'healthy',
        label: 'Opérationnels',
        value: '22',
        detail: 'Disponibilité : 99,8 %',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Opérationnel' }
      },
      {
        id: 'degraded',
        label: 'Dégradés',
        value: '02',
        detail: 'Aucun service interrompu',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Dégradé' }
      }
    ],
    columns: [
      { key: 'service', label: 'Service' },
      { key: 'noeud', label: 'Nœud' },
      { key: 'latence', label: 'Latence' },
      { key: 'disponibilite', label: 'Disponibilité' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { service: 'API principale', noeud: 'PRH-PROD-01', latence: '84 ms', disponibilite: '99,99 %', statut: 'Opérationnel' },
      { service: 'Synchronisation SIRH', noeud: 'PRH-PROD-02', latence: '218 ms', disponibilite: '99,92 %', statut: 'Opérationnel' },
      { service: 'Entrepôt RH', noeud: 'PRH-DATA-01', latence: '310 ms', disponibilite: '99,84 %', statut: 'Dégradé' },
      { service: 'Génération reporting', noeud: 'PRH-JOBS-02', latence: '482 ms', disponibilite: '98,70 %', statut: 'Dégradé' },
      { service: 'Authentification', noeud: 'PRH-AUTH-01', latence: '46 ms', disponibilite: '100 %', statut: 'Opérationnel' }
    ]
  },
  'supervision/journal-acces': {
    metrics: [
      { id: 'all', label: 'Accès sur 24 h', value: '1 284', detail: '312 utilisateurs uniques', tone: 'green' },
      {
        id: 'success',
        label: 'Connexions réussies',
        value: '98,9 %',
        detail: 'Taux conforme',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Autorisé' }
      },
      {
        id: 'blocked',
        label: 'Accès bloqués',
        value: '14',
        detail: '3 comptes concernés',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Bloqué' }
      }
    ],
    columns: [
      { key: 'horodatage', label: 'Horodatage' },
      { key: 'utilisateur', label: 'Utilisateur' },
      { key: 'action', label: 'Action' },
      { key: 'origine', label: 'Origine' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { horodatage: '24 juil. 08:42:16', utilisateur: 'Aïcha Benali', action: 'Connexion', origine: 'Abidjan · 10.18.2.14', statut: 'Autorisé' },
      { horodatage: '24 juil. 08:39:02', utilisateur: 'Marc Koffi', action: 'Export agents', origine: 'Abidjan · 10.18.2.38', statut: 'Autorisé' },
      { horodatage: '24 juil. 08:31:47', utilisateur: 'compte-test-02', action: 'Connexion', origine: 'Externe · 196.45.2.8', statut: 'Bloqué' },
      { horodatage: '24 juil. 08:17:11', utilisateur: 'Paul Mensah', action: 'Modification profil', origine: 'Abidjan · 10.18.3.22', statut: 'Autorisé' },
      { horodatage: '24 juil. 07:58:29', utilisateur: 'Claire Martin', action: 'Consultation rapport', origine: 'Paris · 10.42.1.10', statut: 'Autorisé' }
    ]
  },
  'administration/profils-habilitations': {
    metrics: [
      { id: 'all', label: 'Profils configurés', value: '14', detail: '6 profils métiers', tone: 'green' },
      {
        id: 'sensitive',
        label: 'Accès sensibles',
        value: '04',
        detail: 'Double validation activée',
        tone: 'bronze',
        filter: { columnKey: 'niveau', value: 'Sensible' }
      },
      {
        id: 'review',
        label: 'Revues requises',
        value: '03',
        detail: 'Recertification trimestrielle',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'À recertifier' }
      }
    ],
    columns: [
      { key: 'code', label: 'Code' },
      { key: 'profil', label: 'Profil' },
      { key: 'niveau', label: 'Niveau' },
      { key: 'utilisateurs', label: 'Utilisateurs' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'ADM-RH', profil: 'Administrateur RH', niveau: 'Sensible', utilisateurs: '4', statut: 'Actif' },
      { code: 'GEST-RH', profil: 'Gestionnaire RH', niveau: 'Standard', utilisateurs: '28', statut: 'Actif' },
      { code: 'DIR-MET', profil: 'Direction métier', niveau: 'Sensible', utilisateurs: '8', statut: 'À recertifier' },
      { code: 'LECT-RPT', profil: 'Lecteur reporting', niveau: 'Lecture', utilisateurs: '92', statut: 'Actif' },
      { code: 'SUP-TEC', profil: 'Superviseur technique', niveau: 'Sensible', utilisateurs: '6', statut: 'Actif' }
    ]
  },
  'administration/integrations': {
    metrics: [
      { id: 'all', label: 'Intégrations actives', value: '07', detail: '5 API · 2 fichiers', tone: 'green' },
      {
        id: 'synced',
        label: 'Synchronisées',
        value: '06',
        detail: 'Dernier cycle réussi',
        tone: 'bronze',
        filter: { columnKey: 'statut', value: 'Synchronisé' }
      },
      {
        id: 'incident',
        label: 'À surveiller',
        value: '01',
        detail: 'Données différées de 18 min',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Attention' }
      }
    ],
    columns: [
      { key: 'code', label: 'Code' },
      { key: 'integration', label: 'Intégration' },
      { key: 'type', label: 'Type' },
      { key: 'dernier_cycle', label: 'Dernier cycle' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { code: 'INT-PAIE', integration: 'Système de paie', type: 'API REST', dernier_cycle: 'Aujourd’hui, 08:15', statut: 'Synchronisé' },
      { code: 'INT-ANN', integration: 'Annuaire d’entreprise', type: 'LDAP', dernier_cycle: 'Aujourd’hui, 08:31', statut: 'Synchronisé' },
      { code: 'INT-BDG', integration: 'Budget & finance', type: 'Fichier SFTP', dernier_cycle: 'Aujourd’hui, 07:00', statut: 'Synchronisé' },
      { code: 'INT-LMS', integration: 'Plateforme de formation', type: 'API REST', dernier_cycle: 'Aujourd’hui, 08:24', statut: 'Attention' },
      { code: 'INT-BAD', integration: 'Contrôle d’accès', type: 'Flux temps réel', dernier_cycle: 'Il y a 12 s', statut: 'Synchronisé' }
    ]
  },
  'administration/utilisateurs': {
    metrics: [
      {
        id: 'active',
        label: 'Utilisateurs actifs',
        value: '312',
        detail: '+8 ce mois',
        tone: 'green',
        filter: { columnKey: 'statut', value: 'Actif' }
      },
      {
        id: 'mfa',
        label: 'Double authentification',
        value: '94 %',
        detail: '19 comptes à sécuriser',
        tone: 'bronze',
        filter: { columnKey: 'securite', value: 'MFA active' }
      },
      {
        id: 'suspended',
        label: 'Comptes suspendus',
        value: '07',
        detail: 'Revue mensuelle en attente',
        tone: 'neutral',
        filter: { columnKey: 'statut', value: 'Suspendu' }
      }
    ],
    columns: [
      { key: 'utilisateur', label: 'Utilisateur' },
      { key: 'profil', label: 'Profil' },
      { key: 'securite', label: 'Sécurité' },
      { key: 'connexion', label: 'Dernière connexion' },
      { key: 'statut', label: 'Statut' }
    ],
    rows: [
      { utilisateur: 'Aïcha Benali', profil: 'Direction générale', securite: 'MFA active', connexion: 'Aujourd’hui, 08:42', statut: 'Actif' },
      { utilisateur: 'Marc Koffi', profil: 'Administrateur RH', securite: 'MFA active', connexion: 'Aujourd’hui, 08:17', statut: 'Actif' },
      { utilisateur: 'Sonia Diallo', profil: 'Gestionnaire RH', securite: 'MFA active', connexion: 'Hier, 17:51', statut: 'Actif' },
      { utilisateur: 'Paul Mensah', profil: 'Superviseur technique', securite: 'MFA active', connexion: 'Aujourd’hui, 07:58', statut: 'Actif' },
      { utilisateur: 'Claire Martin', profil: 'Lecteur reporting', securite: 'MFA à activer', connexion: '18 juil. 2026', statut: 'Suspendu' }
    ]
  }
};

export type OrgMemberLevel = 'direction' | 'cadre' | 'agent';

export interface OrgMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly level: OrgMemberLevel;
}

export interface OrgUnit {
  readonly id: string;
  readonly name: string;
  readonly code: string;
  readonly kind: 'gouvernance' | 'direction' | 'département' | 'service';
  readonly leader: OrgMember;
  readonly headcount: number;
  readonly vacancies: number;
  readonly members: readonly OrgMember[];
  readonly children: readonly OrgUnit[];
}

export const ORGANIZATION_CHART: OrgUnit = {
  id: 'direction-generale',
  name: 'Direction générale',
  code: 'DG',
  kind: 'gouvernance',
  leader: { id: 'm-001', name: 'Aïcha Benali', role: 'Directrice générale', level: 'direction' },
  headcount: 286,
  vacancies: 4,
  members: [
    { id: 'm-002', name: 'Jean Morel', role: 'Directeur de cabinet', level: 'cadre' },
    { id: 'm-003', name: 'Nora Bensaïd', role: 'Assistante de direction', level: 'agent' }
  ],
  children: [
    {
      id: 'capital-humain',
      name: 'Capital humain',
      code: 'DCH',
      kind: 'direction',
      leader: { id: 'm-010', name: 'Marc Koffi', role: 'Directeur du capital humain', level: 'direction' },
      headcount: 38,
      vacancies: 1,
      members: [{ id: 'm-011', name: 'Elena Rossi', role: 'HR business partner', level: 'cadre' }],
      children: [
        {
          id: 'recrutement-mobilite',
          name: 'Recrutement & mobilité',
          code: 'DCH-REC',
          kind: 'département',
          leader: { id: 'm-012', name: 'Sonia Diallo', role: 'Responsable recrutement', level: 'cadre' },
          headcount: 12,
          vacancies: 0,
          members: [
            { id: 'm-013', name: 'Mathieu Laurent', role: 'Chargé de recrutement', level: 'agent' },
            { id: 'm-014', name: 'Sofia Amani', role: 'Analyste RH', level: 'agent' }
          ],
          children: []
        },
        {
          id: 'formation-developpement',
          name: 'Formation & développement',
          code: 'DCH-FOR',
          kind: 'service',
          leader: { id: 'm-015', name: 'Imane Saïdi', role: 'Responsable formation', level: 'cadre' },
          headcount: 9,
          vacancies: 1,
          members: [
            { id: 'm-016', name: 'Claire Martin', role: 'Chargée de formation', level: 'agent' },
            { id: 'm-017', name: 'Poste vacant', role: 'Gestionnaire LMS', level: 'agent' }
          ],
          children: []
        }
      ]
    },
    {
      id: 'operations-terrain',
      name: 'Opérations & terrain',
      code: 'DOT',
      kind: 'direction',
      leader: { id: 'm-020', name: 'Nadia Diop', role: 'Directrice des opérations', level: 'direction' },
      headcount: 116,
      vacancies: 2,
      members: [{ id: 'm-021', name: 'Amadou Traoré', role: 'Responsable performance', level: 'cadre' }],
      children: [
        {
          id: 'exploitation-nord',
          name: 'Exploitation Nord',
          code: 'DOT-NORD',
          kind: 'département',
          leader: { id: 'm-022', name: 'Yao Kouamé', role: 'Chef d’exploitation', level: 'cadre' },
          headcount: 56,
          vacancies: 0,
          members: [
            { id: 'm-023', name: 'Mariam Sow', role: 'Superviseure de zone', level: 'cadre' },
            { id: 'm-024', name: 'Oumar Diallo', role: 'Agent d’exploitation', level: 'agent' }
          ],
          children: []
        },
        {
          id: 'exploitation-sud',
          name: 'Exploitation Sud',
          code: 'DOT-SUD',
          kind: 'département',
          leader: { id: 'm-025', name: 'David Okoro', role: 'Chef d’exploitation', level: 'cadre' },
          headcount: 48,
          vacancies: 2,
          members: [
            { id: 'm-026', name: 'Aminata Coulibaly', role: 'Superviseure de zone', level: 'cadre' },
            { id: 'm-027', name: 'Poste vacant', role: 'Agent d’exploitation', level: 'agent' }
          ],
          children: []
        }
      ]
    },
    {
      id: 'systemes-information',
      name: 'Systèmes d’information',
      code: 'DSI',
      kind: 'direction',
      leader: { id: 'm-030', name: 'Paul Mensah', role: 'Directeur des systèmes d’information', level: 'direction' },
      headcount: 46,
      vacancies: 1,
      members: [{ id: 'm-031', name: 'Sarah El Idrissi', role: 'Responsable sécurité', level: 'cadre' }],
      children: [
        {
          id: 'donnees-integrations',
          name: 'Données & intégrations',
          code: 'DSI-DATA',
          kind: 'département',
          leader: { id: 'm-032', name: 'Nora Bensaïd', role: 'Responsable data', level: 'cadre' },
          headcount: 18,
          vacancies: 1,
          members: [
            { id: 'm-033', name: 'Sofia Amani', role: 'Analyste données RH', level: 'cadre' },
            { id: 'm-034', name: 'Karim Haddad', role: 'Ingénieur intégration', level: 'agent' }
          ],
          children: []
        },
        {
          id: 'support-utilisateurs',
          name: 'Support utilisateurs',
          code: 'DSI-SUP',
          kind: 'service',
          leader: { id: 'm-035', name: 'Louis Bernard', role: 'Responsable support', level: 'cadre' },
          headcount: 16,
          vacancies: 0,
          members: [
            { id: 'm-036', name: 'Lucie Kamara', role: 'Technicienne support', level: 'agent' },
            { id: 'm-037', name: 'Oumar Diallo', role: 'Technicien support', level: 'agent' }
          ],
          children: []
        }
      ]
    },
    {
      id: 'finance-achats',
      name: 'Finance & achats',
      code: 'DFI',
      kind: 'direction',
      leader: { id: 'm-040', name: 'Léa Moreau', role: 'Directrice financière', level: 'direction' },
      headcount: 42,
      vacancies: 0,
      members: [{ id: 'm-041', name: 'Thomas N’Guessan', role: 'Contrôleur de gestion', level: 'cadre' }],
      children: [
        {
          id: 'achats-moyens-generaux',
          name: 'Achats & moyens généraux',
          code: 'DFI-ACH',
          kind: 'service',
          leader: { id: 'm-042', name: 'Clara Rossi', role: 'Responsable achats', level: 'cadre' },
          headcount: 14,
          vacancies: 0,
          members: [
            { id: 'm-043', name: 'Maya Keita', role: 'Acheteuse', level: 'agent' },
            { id: 'm-044', name: 'Alain Dupont', role: 'Gestionnaire administratif', level: 'agent' }
          ],
          children: []
        }
      ]
    }
  ]
};
