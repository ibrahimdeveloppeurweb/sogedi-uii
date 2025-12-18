import { Agent } from "../rh/agent"
import { Mission } from "../rh/mission"
import { CategorieReparation } from "./categorie-reparation"
import { Devis } from "./devis"
import { Rapport } from "./rapport"
import { Vehicule } from "./vehicule"

export interface Reparation {
  uuid?: any,
  id?: any,
  demande?: string,
  gravite?: string,
  etat?: string,
  priorite?: string,
  date?: string,
  agent?: Agent
  description?: string,
  folder?: any,
  vehicule?: Vehicule,
  mission?: Mission,
  diagnostique: any,
  libelleVehicule?: any,
  categorie?: CategorieReparation,
  demandeur?: any,
  etatCourant?:any,
  rapport?: Rapport,
  devis?: Devis,
  code?: string,
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
