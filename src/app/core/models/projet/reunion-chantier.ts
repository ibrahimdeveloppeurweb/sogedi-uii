import { RapportProjet } from "./rapport";
import { PvExecution } from "./pv-execution";
import { Projet } from "./projet";

export interface ReunionChantier {
  uuid?: any;
  id?: any;
  code?: any;
  etat?: string;
  type?: string;
  lieu?: string;
  dateD?: string;
  dateF?: string;
  jours?: string;
  heureO?: string;
  heureD?: string;
  heureF?: string;
  status?: string;
  rappel?: string;
  contenu?: string;
  typeFin?: string;
  libelle?: string;
  categorie?: string;
  ordreJour?: string;
  brouillon?: string;
  redaction?: string;
  frequence?: string;
  dateRappel?: string;
  repetition?: string;
  description?: string;
  typeReunion?: string;
  periodicite?: string;
  dateProchaine?: string;
  ordreProchaine?: string;
  journeeEntiere?: string;
  pvExecutions?: PvExecution[];
  organismeInitiateur?: string;

  duree?: any;
  detail?: any,
  rappels?: any;
  projet?: Projet;
  participants?: any;
  finRepetition?: any;
  typeRepetMens?: any;
  dateRepetitions?: any;
  jourMoisRepetMens?: any;
  ordreJourRepetMens?: any;

  intervale?: number;

  rapport?: RapportProjet;
  pvExecution?: PvExecution[];

  file?: any,
  folder?: any,
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}
