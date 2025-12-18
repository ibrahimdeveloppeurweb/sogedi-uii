
import { Ligne } from "./ligne";
import { Mission } from "../rh/mission";
import { Tresorerie } from "../tresorerie/tresorerie";

export interface OptionLigne {
  uuid?: any;
  id?: any,
  mode?: string,
  type?: string,
  date?: string,
  solde?: number,
  dotattionBudgetaire?: number,
  dotattionBudgetaireA?: number,
  engagementsAn?: number,
  engagementsAc?: number,
  engagementsCu?: number,
  budgetDispo?: number,
  ligne?: Ligne,
  tresorerie?: Tresorerie,
  missions?: Mission[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
