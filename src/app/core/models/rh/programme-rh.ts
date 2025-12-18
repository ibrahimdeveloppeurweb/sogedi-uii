import { Marche } from "../dmc/marche";
import { Conge } from "./conge";
import { Mission } from "./mission";
import { Direction } from "../setting/direction";
import { OptionPlanification } from "./option-planification";
import { Departement } from "../setting/departement";
import { Annee } from "../setting/annee";
import { Groupe } from "../setting/groupe";
import { Pnd } from "../projet/pnd";

export interface ProgrammeRh{
  uuid?: any,
  id?: any,
  code?: any,
  list?: any,
  annee?: Annee,
  libelle?: string,
  etat?: string,
  type?: string,
  detail?: string,
  niveau?: string,
  periode?: string,
  missions?: Mission[],
  direction?: Direction,
  unite?: Groupe,
  conseil?: Groupe,
  mois?: string,
  folder?: any,
  structure?: string,
  departement?: Departement,
  marches?: Marche[],
  options?: OptionPlanification[],
  conges?: Conge[],
  pnd?: Pnd,
  etatCourant?: any,
  debut?: string,
  fin?: string,
  nom?: string,
  dateDi?: string,
  dateDe?: string,
  nbMission?: number,
  nbConges?: number,
  mtnMission?: number,
  nbMissions?: number,
  mtnMissions?: number,
  nbMarches?: number,
  montant?: number,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
