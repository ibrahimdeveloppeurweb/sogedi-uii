import { Facture } from "../sapmod/facture";
import { Fournisseur } from "../tiers/fournisseur";

export interface Patente{
  uuid?: any,
  id?: any,
  numero?: string,
  date?: string,
  dateD?: string,
  dateF?: string,
  etat?: string,
  dateRen?: string,
  description?: string,
  vehicules?: any[],
  facture?: Facture,
  folder?: any,
  code?: string,
  createdAt?: string,
  tiers?: Fournisseur,
  isDelete: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
