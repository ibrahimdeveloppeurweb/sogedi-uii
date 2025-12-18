import { Facture } from "../sapmod/facture";
import { Fournisseur } from "../tiers/fournisseur";
import { Vehicule } from "./vehicule";

export interface Visite{
  uuid?: any,
  id?: any,
  numero?:string,
  vignette?:string,
  facture?: Facture,
  date?: string,
  dateF?: string,
  dateD?: string,
  etat?: string,
  code?: string,
  dateRen?: string,
  description?: string,
  tiers?: Fournisseur,
  vehicule?: Vehicule,
  folder?: any,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
