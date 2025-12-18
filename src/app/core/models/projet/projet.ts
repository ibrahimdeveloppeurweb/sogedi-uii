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
import { VisiteChantier } from './visite-chantier';
import { Convention } from '../dmc/convention';
import { Agent } from '../rh/agent';
import { Folder } from '../extra/folder';

export interface Projet {
  uuid?: any;
  id?: any;
  etat?: string;
  code?: string;
  type?: string;
  dateD?: string;
  dateF?: string;
  phase?: string;
  dateRP?: string;
  dateRD?: string;
  numero?: string;
  nature?: string;
  pointA?: string;
  pointD?: string;
  libelle?: string;
  nouveau?: string;
  priorite?: string;
  contexte?: string;
  videoFin?: string;
  categorie?: string;
  structure?: string;
  convention?: Convention;
  visibilite?: string,
  description?: string;
  dateAchevement?: string,
  videoExecution?: string;
  videoDemarrage?: string;
  frequenceRapport?: string; // FREQUENCE DE REALISATION DES RAPPORTS

  nbrA?: number; // NONBRE D'ACCIDENT
  nbrI?: number; // NONBRE D'INCIDENT
  nbrT?: number; // NONBRE DE TRAVAUX
  nbrIR?: number; // NONBRE D'INCIDENT RESOLU
  nbrTA?: number; // NONBRE DE TRAVAUX ARRETE
  nbrTE?: number; // NONBRE DE TRAVAUX EN COURS
  nbrTT?: number; // NONBRE DE TRAVAUX TERMINE
  nbrDP?: number; // NONBRE DE DECOMPTE PAYE
  nbrDE?: number; // NONBRE DE DECOMPTE EMIS
  tauxP?: number; // TAUX D'EXECUTION PHYSIQUE
  tauxF?: number; // TAUX D'EXECUTION FINANCIERE
  tauxFReel?: number; // TAUX D'EXECUTION FINANCIERE
  tauxPReel?: number; // TAUX D'EXECUTION PHYSIQUE REEL
  nbrAA?: number; // NONBRE D'ACCIDENT AVEC ARRET DE TRAVAIL
  budget?: number;
  nbrINR?: number; // NONBRE D'INCIDENT NON RESOLU
  tauxCD?: number; // TAUX DE CONSOMMATION DE DELAI
  tauxVE?: number; // TAUX DE VITESSE D'EXECUTION
  nbrASA?: number; // NONBRE D'ACCIDENT SANS ARRET DE TRAVAIL
  nbrMois?: number;
  largeur?: number;
  hauteur?: number;
  surface?: number;
  longueur?: number;
  latitude?: number;
  longitude?: number;
  nbrTravee?: number;
  montantEB?: number; //  MONTANT ECART BUDGETAIRE
  montantDE?: number; // MONTANT TOTAL DE DECOMPTE EMIS
  evolutionP?: number;
  evolutionF?: number;
  montantDEP?: number; // MONTANT TOTAL DE DECOMPTE EMIS PAYE
  kilometrage?: number;
  itineraireE?: number; // LONGUEUR EXECUTE
  itineraireA?: number; // LONGUEUR ACTUALISE
  itineraireP?: number; // LONGUEUR PREVU
  sommeAvenants?: number;
  sommeAvenantsET?: number;
  sommeAvenantsMC?: number;

  data?: any;
  file?: any;
  duree?: any;
  folder?: any;
  appuis?: any;
  mission?: any;
  fondation?: any;
  entreprise?: any;
  structures?: any;
  contratMission?: any;
  dossierPaiement?: any;
  title?: any;
  detail?: any;
  lastRapport?: any;
  lastProgrammeChantier?: any;
  contratEntreprise?: any;
  selectDepartementAgeroute?: any;
  traces?: any[];
  cautions: any[];
  membres?: any[];
  localites?: any[];
  itineraires?: any[];
  localisations?: any[];
  dossiersPaiement?: any[];

  lot?: Lot;
  dqe?: Dqe;
  chef?: Agent;
  assistant?: Agent;
  avenants?: Avenant;
  poids?: PoidsProjet,
  direction?: Direction;
  groupe?: GroupeProjet;
  departement?: Departement;
  consistance?: Consistance;
  projectEvaluation?: ProjectEvaluation,
  constats: Constat[];
  rapports?: RapportProjet[],
  ordresServices?: Os[],
  oldConstats: OldConstat[]
  oldDecomptes: OldDecompte[],
  reunions?: ReunionChantier[];
  pvExecutions?: PvExecution[];
  impactSocials?: ImpactSocial[];
  oldAttachements: OldAttachement[],
  visiteChantiers?: VisiteChantier[];
  devis: any[],

  nbrRisques?: number

  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  isDelete?: boolean;
}

export interface ProjectEvaluation {
  iri?: number,
  gravite: number,
  cadence?: number,
  drainage?: number,
  accidents: number,
  frequence: number,
  conformite?: number,
  esthetique?: number,
  deflexions?: number,
  degradation1?: number,
  pointCritique?: number,
  degradation2?: number,
  environnement?: number
}

export interface PoidsProjet {
  qse: number,
  delai: number
}

export interface ProjetPhotos {
  code: string;
  date: any;
  create: any;
  createdAt: any;
  description: string;
  folder: Folder;
  id: number;
  update: any;
  updatedAt: any;
  uuid: string;
}

export interface SuiviProjets {
  title: string,
  projets: SuiviProjet[]
}
export interface AvancementPP {
  a: number,
  b: number
}
export interface SuiviProjet {
  intitule?: string,
  financement?: string,
  coutProjet?: number,
  coutTravaux?: number,
  coutControle?: number,
  coutK?: number, // Coût au Kilomètre
  longueur?: number,
  dateD?: string,
  finPrevue?: string,
  entreprises?: string[],
  controles?: string[],
  bailleurs?: string[],
  tauxAPG?: number, // Taux d'Avancement Physique Global
  tauxAPGAIC?: number, // Taux d'Avancement Physique Global Avec Installation Chantier
  tauxAPGSIC?: number, // Taux d'Avancement Physique Global Sans Installation Chantier
  tauxC?: number, // Taux de Consommation
  difficultes?: string[],
  actions?: string[],
  delaiMO?: string, // Délai de Mise en Oeuvre
  responsables?: string[],
  ouvrageP?: number, // Ouvrage Principal
  axeP?: number, // Axe Principal
  voirie?: number,
  depRE?: AvancementPP, // Déplacements de Réseaux et Expropriation
  degE?: AvancementPP, // Dégagements des Emprises
  terG?: AvancementPP, // Terrassements Généraux
  terGC?: AvancementPP, // Terrassements Généraux et Chaussées
  ouvrageAA?: AvancementPP, // Ouvrages d'Art et Assainissement
  chaussees?: AvancementPP,
  sigE?: AvancementPP, // Signalisations et Environnement
  assD?: AvancementPP, // Assainissement et Drainage
  fonA?: AvancementPP, // Fondation des Appuis
  eleA?: AvancementPP, // Elévation des Appuis
  tabE?: AvancementPP, // Tablier et Equipements
  localites?: string[],
  dernierTD?: number, // Dernier Taux de Décaissement
  dateDTD?: string, // Date de Dernier Taux de Décaissement
  dernierTF?: number, // Dernier Taux de Facturation
  dateDTF?: string, // Date de Dernier Taux de Facturation
}

