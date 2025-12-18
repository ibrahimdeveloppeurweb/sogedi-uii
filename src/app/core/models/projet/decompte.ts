import { Validation } from "../extra/validation";
import { Paiement } from "../tresorerie/paiement";
import { AttachementProjet, OldAttachement } from "./attachement-projet";

export interface Decompte {
  id?: any;
  uuid?: any;
  facture?: any;
  paiements?: Paiement[];
  details?: any;
  numero?: string;
  prcAvanceDemarrage?: Number,
  prcPenalite?: number,
  prcRetenuGarantie?: number,
  resteAvance?: number,
  numCompteC: string,
  numCompteB: string,
  domicileBancaire: string,
  imputBudgetaire: string,
  financeTresor: number,
  financeDon: number,
  financeEmprunt: number,
  devisQuantitatif?: any,
  validation?: Validation,
  objet?: string;
  montant?: number;
  montantG?: number;
  createdAt?: string;
  updatedAt?: string;
  etatCourant?: any;
  create?: string;
  update?: string;
  folder?: any;
  title?: any;
  ordonnancements?: any;
  attachementProjet?: AttachementProjet;
  isDelete?: boolean;
}

export interface OldDecompte {
  id?: string;
  uuid?: string;
  numeroDecompte?: string;
  dateD?: string;
  dateF?: string;
  acompteNet: number;
  pourcentage: number;
  acompteHt: number;
  partBailleur: number;
  partEtat: number;
  penalite: number;
  retenueA: number;
  retenueG: number;
  folder?: any;
  create?: any;
  createdAt?: string;
  update?: string;
  updatedAt?: string;
  attachements?: OldAttachement[]
}
