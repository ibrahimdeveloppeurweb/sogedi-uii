import { FacturationMod } from "./facturation-mod";

export interface Recouvrement {
  i?: any;
  uuid?: any;
  etat?: string;
  date?: string;
  mode?: string;
  numero?: string;
  paye?: number;
  impaye?: number;
  montant?: number;
  facture?: FacturationMod;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}

export interface RecouvrementChat {
  i?: any;
  uuid?: any;
  sender?: any;
  date?: string;
  heure?: string;
  text?: string;
  file?: any;
}
