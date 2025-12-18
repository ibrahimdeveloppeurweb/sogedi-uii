import { Direction } from "leaflet";
import { ProgrammeRh } from "./programme-rh";
import { Departement } from "../setting/departement";
import { Conge } from "./conge";
import { Mission } from "./mission";


export interface OptionPlanification{
  uuid?: any,
  id?: any,
  code?: string,
  type?: string,
  libelle?: string,
  structure?: string,
  mois?: string,
  nom?: string,
  etat?: string,
  planification?: ProgrammeRh,
  direction?: Direction,
  departement?: Departement,
  conges?: Conge[],
  missions?: Mission[],
  nbConges?: number,
  nbMission?: number,
  mtnMission?: number,
  nbMissions?: number,
  mtnMissions?: number,
  isDelete?: boolean,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
