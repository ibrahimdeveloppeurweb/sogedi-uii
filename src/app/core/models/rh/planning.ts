import { Conge } from "./conge";
import { Mission } from "./mission";
import { OptionPlanification } from "./option-planification";

export interface Planning{
  uuid?: any,
  id?: any,
  annee?: any,
  libelle?: string,
  etat?: string,
  type?: string,
  detail?: string,
  missions?: Mission[],
  options?: OptionPlanification[],
  conges?: Conge[],
  etatCourant?: any,
  debut?: string,
  fin?: string,
  nbMission?: number,
  montant?: number,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
