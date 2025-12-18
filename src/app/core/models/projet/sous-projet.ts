import { Dqe } from './dqe';
import { Os } from '../dmc/os';
import { Lot } from '../dmc/lot';
import { RapportProjet } from './rapport';
import { Avenant } from './avenant';
import { OldDecompte } from './decompte';
import { Consistance } from './consistance';
import { PvExecution } from './pv-execution';
import { ImpactSocial } from './impact-social';
import { GroupeProjet } from './groupe-projet';
import { Constat, OldConstat } from './constat';
import { Direction } from '../setting/direction';
import { ReunionChantier } from './reunion-chantier';
import { Departement } from '../setting/departement';
import { AttachementProjet, OldAttachement } from './attachement-projet';
import { Projet } from './projet';
import { Agent } from '../rh/agent';
import { Folder } from '../extra/folder';

export interface SousProjet {
  uuid?: any;
  id?: any;
  etat?: string;
  code?: string;
  type?: string;
  dateD?: string;
  dateF?: string;
  numero?: string;
  nature?: string;
  pointA?: string;
  pointD?: string;
  libelle?: string;
  nouveau?: string;
  contexte?: string;
  structure?: string;
  description?: string;
  videoDemarrage?: string;
  frequenceRapport?: string; // FREQUENCE DE REALISATION DES RAPPORTS

  videoExecution?: string;
  videoFin?: string;
  categorie?: string;
  hauteur?: number;
  surface?: number;
  latitude?: number;
  longitude?: number;
  kilometrage?: number;
  chef?: Agent;
  assistant?: Agent;
  direction?: Direction;
  projet?: Projet;
  departement?: Departement;
  consistance?: Consistance;
  data?: any;
  file?: any;
  duree?: any;
  folder?: any;
  mission?: any;
  entreprise?: any;
  traces?: any[];
  membres?: any[];
  localites?: any[];
  itineraire?: any;
  localisations?: any[];
  selectDepartementAgeroute?: any
  contratEntreprise?: any;
  dossierPaiement?: any;
  budget?: number;


  tauxPReel?: number; // TAUX D'EXECUTION PHYSIQUE REEL
  nbrASA?: number; // NONBRE D'ACCIDENT SANS ARRET DE TRAVAIL
  structures?: any;
  nbrAA?: number; // NONBRE D'ACCIDENT AVEC ARRET DE TRAVAIL
  nbrA?: number; // NONBRE D'ACCIDENT
  nbrINR?: number; // NONBRE D'INCIDENT NON RESOLU
  nbrIR?: number; // NONBRE D'INCIDENT RESOLU
  nbrI?: number; // NONBRE D'INCIDENT
  nbrTA?: number; // NONBRE DE TRAVAUX ARRETE
  nbrTE?: number; // NONBRE DE TRAVAUX EN COURS
  nbrTT?: number; // NONBRE DE TRAVAUX TERMINE
  nbrT?: number; // NONBRE DE TRAVAUX
  montantDEP?: number; // MONTANT TOTAL DE DECOMPTE EMIS PAYE
  montantDE?: number; // MONTANT TOTAL DE DECOMPTE EMIS
  nbrDP?: number; // NONBRE DE DECOMPTE PAYE
  nbrDE?: number; // NONBRE DE DECOMPTE EMIS
  tauxCD?: number; // TAUX DE CONSOMMATION DE DELAI
  tauxVE?: number; // TAUX DE VITESSE D'EXECUTION
  tauxP?: number; // TAUX D'EXECUTION PHYSIQUE
  tauxF?: number; // TAUX D'EXECUTION FINANCIERE
  montantEB?: number; //  MONTANT ECART BUDGETAIRE
  evolutionP?: number;
  evolutionF?: number;
  sommeAvenants?: number;

  cautions: any[]; // LISTE DES CAUTIONS
  constats: Constat[]; // LISTE DES CONSTATS
  rapports?: RapportProjet[],
  itineraireE?: number; // LONGUEUR EXECUTE
  itineraireA?: number; // LONGUEUR ACTUALISE
  itineraireP?: number; // LONGUEUR PREVU
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  isDelete?: boolean;
  nbrMois?: number;
  projectEvaluation?: ProjectEvaluation;

  poids?: PoidsProjet;
  dateAchevement?: string;
  dateRP?: string;
  dateRD?: string;
  ordresServices?: Os[];
  sommeAvenantsET?: number;
  sommeAvenantsMC?: number;
  oldConstats: OldConstat[];
  longueur?: number;
  largeur?: number;
  nbrTravee?: number;
  appuis?: any;
  fondation?: any;

  lot?: Lot;
  dqe?: Dqe;
  avenants?: Avenant;
  groupe?: GroupeProjet;
  oldDecomptes: OldDecompte[],
  reunions?: ReunionChantier[];
  pvExecutions?: PvExecution[];
  impactSocials?: ImpactSocial[];
  oldAttachements: OldAttachement[],
  devis: any[],
}

export interface ProjectEvaluation {
  accidents: number,
  frequence: number,
  gravite: number,
  cadence?: number,
  conformite?: number,
  esthetique?: number,
  degradation1?: number,
  drainage?: number,
  pointCritique?: number,
  iri?: number,
  degradation2?: number,
  deflexions?: number,
  environnement?: number
}

export interface PoidsProjet {
  qse: number,
  delai: number
}

export interface ProjetPhotos {
  code: string;
  create: any;
  createdAt: any;
  date: any;
  description: string;
  folder: Folder;
  id: number;
  update: any;
  updatedAt: any;
  uuid: string;
}

