import { OldDecompte } from "../projet/decompte";

export interface Paiement {
  uuid?: any;
  id?: any,
  code?: string,
  numero?: string,
  facture?: any,
  decompte?: any,
  dateP?: string,
  echeance?: string,
  acompte?: string,
  rembourser?: number,
  montantHt?: number,
  montantTva?: number,
  options?: any;
  etatCourant?: any;
  numeroLot?: string,
  libelleLot?: string,
  numeroProjet?: string,
  libelleProjet?: string,
  montantProjet?: string,
  libelle?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  fonctionnement?: string
}

export interface OldPaiement {
  uuid?: string,
  id?: number,
  numero?: string,
  decompte?: OldDecompte,
  montantPaye?: number,
  date?: string,
  folder?: any,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
