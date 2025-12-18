import { GroupeProjet } from "../projet/groupe-projet";
import { Dqe } from "./dqe";


export interface Attachement {
  id?: any;
  dqe?: Dqe;
  uuid?: any;
  date?: string;
  etat?: string;
  status?: string;
  convention?: string;
  projet?: GroupeProjet
  numero?: string;
  libelle?: string;
  months: any[];
  options: Option[];
  periodicite?: string;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}

export interface Option {
  id?: any;
  uuid?: any;
  unite?: string;
  designation?: string;
  montant?: number;
  months: Month[];
  qte?: number;
  prix?: number;
  trimestre?: string;
}
export interface Month {
  id?: any;
  uuid?: any;
  mois?: string;
  qte?: number;
  montant?: number;
}

