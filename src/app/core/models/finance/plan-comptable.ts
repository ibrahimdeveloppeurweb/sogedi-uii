export interface PlanComptable {
expanded: any;
  id?: number;
  code: string;
  libelle: string;
  type: 'classe' | 'sous_classe' | 'compte' | 'sous_compte';
  codeParent?: string;
  classe?: string;
  actif: boolean;
  description?: string;
  dateCreation?: string;
  dateModification?: string;
  enfants?: PlanComptable[];
}

export interface PlanComptableResponse {
  success: boolean;
  data?: PlanComptable | PlanComptable[];
  message?: string;
  errors?: string[];
  total?: number;
}

export interface ImportResult {
  success: number;
  errors: number;
  details: string[];
}

export interface Statistics {
  total: number;
  classes: number;
  sous_classes: number;
  comptes: number;
  sous_comptes: number;
  inactifs: number;
}

export interface PlanComptableFilter {
  type?: string;
  classe?: string;
  parent?: string;
  search?: string;
  hierarchical?: boolean;
}

export const TYPE_LABELS = {
  classe: 'Classe',
  sous_classe: 'Sous-classe',
  compte: 'Compte',
  sous_compte: 'Sous-compte'
};

export const CLASSE_LABELS = {
  '1': 'Classe 1 - Comptes de ressources durables',
  '2': 'Classe 2 - Comptes d\'actif immobilisé',
  '3': 'Classe 3 - Comptes de stocks',
  '4': 'Classe 4 - Comptes de tiers',
  '5': 'Classe 5 - Comptes de trésorerie',
  '6': 'Classe 6 - Comptes de charges des activités ordinaires',
  '7': 'Classe 7 - Comptes de produits des activités ordinaires',
  '8': 'Classe 8 - Comptes des autres charges et des autres produits',
  '9': 'Classe 9 - Comptes des engagements hors bilan et comptes de la comptabilité analytique de gestion'
};