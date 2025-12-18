import { Lot } from "../dmc/lot";
import { OptionConstat } from "./option-constat";
import { Projet } from "./projet";
import { SousProjet } from "./sous-projet";

export interface Constat {
  uuid?: any;
  id?: any;
  lot?: Lot;
  numero?: string;
  title?: string;
  code?: string;
  etat?: string;
  validation?: any;
  options?: OptionConstat[];
  projet?: Projet;
  dqe?: any;
  sousProjet?: SousProjet;
  file?: any;
  etatCourant?: any;
  folder?: any;
  periode?: string;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  isDelete?: boolean;
}

export interface OldConstat {
  id?: string;
  uuid?: string;
  libelle?: string;
  dateD?: string;
  dateF?: string;
  folder?: any;
  itineraires?: Itineraire[];
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}

export interface Itineraire {
  id?: string;
  uuid?: string;
  libelle?: string;
  depart?: string;
  arrive?: string;
  distance?: number
}
