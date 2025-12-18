import { Facture } from "../sapmod/facture";
import { Fournisseur } from "../tiers/fournisseur";

export interface Assurance{
  status: string;
  uuid?: any,
  id?: any,
  attestation?: string,
  police?: string,
  date?: string,
  dateD?: string,
  dateF?: string,
  etat?: string,
  dateRen?: string,
  description?: string,
  vehicules?: any[],
  compagnie?: Fournisseur,
  facture?: Facture,
  folder?: any,
  code?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
