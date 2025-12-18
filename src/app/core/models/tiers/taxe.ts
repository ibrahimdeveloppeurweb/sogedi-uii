import { Fournisseur } from "./fournisseur";

export interface Taxe {
  uuid?: string,
  id?: number,
  code?: string,
  codeTaux?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  tiers?: Fournisseur,
  libelle?: any
  dscription?: any
  valeur?: any,
  comptableAchat?: string,
  comptableVente?: string,
}
