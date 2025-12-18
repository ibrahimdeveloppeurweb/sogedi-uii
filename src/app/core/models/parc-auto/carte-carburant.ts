
import { Projet } from "../projet/projet"
import { Agent } from "../rh/agent"
import { Service } from "../setting/service"
import { Fournisseur } from "../tiers/fournisseur"
import { Consommation } from "./consommation"
import { Zone } from "./zone"

export interface CarteCarburant {
  uuid?: any,
  id?: any
  libelle?: string
  description?: string
  montant?: number
  identifiant?: string
  typeResponsable?: string
  responsable?: Agent
  tiers?: Fournisseur
  zone?: Zone
  service?: Service
  projet?: Projet
  solde?: number
  totalConsommation?: number
  totalApprovisionnement?: number
  consommations?: Consommation[]
  createdAt?: string
  updatedAt?: string
  isDelete?: boolean
  create?: string
  update?: string
}
