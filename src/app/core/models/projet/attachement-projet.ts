import { Dq } from "../dmc/dq";
import { OldConstat } from "./constat";
import { Decompte } from "./decompte";
import { GroupeProjet } from "./groupe-projet";
import { SousProjet } from "./sous-projet";

export interface AttachementProjet {
optionAttachement: any;
  id?: any;
  dq?: Dq;
  uuid?: any;
  code?: any;
  date?: string;
  etat?: string;
  title?: string;
  montantG?: number;
  total?: number;
  montant?: number;
  montantN?: number;
  montantCumul?: number;
  montantPrecedent?: number;
  status?: string;
  devisQuantitatif?:any;
  validate?: string;
  validation?: any;
  etatCourant?: any;
  projet?: GroupeProjet;
  sousProjet?: SousProjet;
  decompte?: Decompte
  numero?: string;
  libelle?: string;
  options: Option[];
  periodes: String[]
  periodicite?: string;
  file?: any;
  data?: any;
  folder?: any;
  groupeAttachement?: any;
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
  quantiteActuel?:number;
  montantPrecedent?:number;
  montantActuel?:number;
  quantiteExecute?:number;
  quantitePrecedente?:number;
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


export interface OldAttachement {
  id?: string,
  uuid?: string,
  numeroAttachement: string,
  dateD: string,
  dateF: string,
  montantN: number,
  montantN1: number,
  montantCumul: number,
  tauxCumul: number,
  tauxMois: number,
  constats: OldConstat[],
  folder?: any[];
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}

