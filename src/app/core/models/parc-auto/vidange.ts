import { Facture } from "../sapmod/facture";
import { Fournisseur } from "../tiers/fournisseur";
import { Vehicule } from "./vehicule";

export interface Vidange{
  uuid?: any,
  id?: any,
  numero?: string,
  kmDebut?: number,
  kmFin?: number,
  date?: string,
  etat?: string,
  dateD?: string,
  code?: string,
  dateRen?: string,
  description?: string,
  vehicule?: Vehicule,
  tiers?: Fournisseur,
  facture?: Facture,
  folder?: any,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
