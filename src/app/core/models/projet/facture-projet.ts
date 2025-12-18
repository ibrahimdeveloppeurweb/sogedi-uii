import { Decompte } from "./decompte";
import { Paiement } from "../tresorerie/paiement";
import { OptionValidation } from "../extra/option-validation";

export interface FactureProjet {
  id?: any;
  uuid?: any;
  type?: string;
  etat?: string;
  objet?: string;
  numero?: string;
  montant?: number;
  acompte?: number;
  montantHt?: number;
  montantTva?: number;
  rembourser?: number;
  decompte?: Decompte;
  paiements?: Paiement[];
  etatCourant?: OptionValidation,
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  folder?: any;
  isDelete?: boolean;
}
