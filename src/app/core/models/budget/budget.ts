import { Annee } from "../setting/annee";
import { OptionLigne } from "./option-ligne";

export interface Budget {
  folder(folder: any): any;
  data: any;
  uuid?: any;
  id?: any,
  annee?: Annee,
  debutEx: any,
  finEx: any,
  debutPaniD?: any,
  finPaniD?: any,
  fin?: any,
  finP?: any,
  debutP?: any,
  debut?: any,
  title?: any;
  structures?: any;
  departements?: any;
  directions?: any; 
  services?: any; 
  detail?: any;
  libelle?: any,
  etatCourant?: any;
  options?: OptionLigne,
  solde?: number,
  type?: string,
  etat?: string,
  isLigne?: boolean,
  anneeInt?:any, 
  montant?: number,
  montantV?: number,
  engagementCumule?: number,
  disponibleBudget?: number,
  montantDepassement?: number,
  montantConsommation?: number,
  statut?: string,
  periode?: string,
  reste?: number,
  depense?: number,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
  isDelete?: boolean,
  typeBudgets?:any,
  optionBudgets?: any[];
  listPlanningBudgets?: any[];
  validation?: any;
  categorie?: any;
}

