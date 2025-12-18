import { Annee } from "../setting/annee";
import { Budget } from "./budget";
import { OptionLigne } from "./option-ligne";

export interface Ligne {
  data: any;
  uuid?: any;
  id?: any,
  ref?: any,
  annee?: Annee,
  codeLigne?: string,
  libelle?: string,
  options?: OptionLigne,
  solde?: number,
  montant?: number,
  reste?: number,
  depense?: number,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
  isDelete?: boolean,
  info?: any,
  budget? : Budget,
  montantV: number;
  montantE: number;
  montantP?: number;
  libelleLigne: string;
}
