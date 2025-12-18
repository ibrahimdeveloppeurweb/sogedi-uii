import { Projet } from "./projet";
import { PvExecution } from "./pv-execution";

export interface VisiteChantier {
  uuid?: any;
  id?: any;
  code?: any;
  detail?: any,
  lieu?: string;
  type?: string;
  etat?: string;
  dateD?: string;
  duree?: number;
  jours?: string;
  dateF?: string;
  heureD?: string;
  projet?: Projet;
  heureF?: string;
  typeFin?: string;
  libelle?: string;
  brouillon?: string;
  categorie?: string;
  intervale?: number;
  repetition?: string;
  participants?: any[];
  description?: string;
  finRepetition?: string;
  typeRepetMens?: string;
  autreCategorie?: string;
  journeeEntiere?: string;
  pvExecutions?: PvExecution[];
  jourMoisRepetMens?: string;
  ordreJourRepetMens?: string;
  organismeInitiateur?: string;

  file?: any,
  folder?: any,
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}
