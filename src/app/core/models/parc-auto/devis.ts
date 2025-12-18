import { OptionValidation } from "../extra/option-validation";
import { Fournisseur } from "../tiers/fournisseur";
import { Reparation } from "./reparation";

export interface Devis {
  uuid?: any,
  id?: any,
  code?: any,
  montant?: number,
  totalRessource?: number,
  totalTva?: number,
  date?: string,
  datedevis?: string,
  ressources?: any[],
  etatCourant?: OptionValidation,
  taches?: any[],
  garage?: Fournisseur,
  reparation?: Reparation,
  description?:string,
  DescriptionTache?: string,
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
