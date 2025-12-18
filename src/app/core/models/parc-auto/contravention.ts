import { Chauffeur } from "./chauffeur"
import { Vehicule } from "./vehicule"

export interface Contravention {
  uuid?: any,
  id?: any,
  chauffeur?: Chauffeur,
  infraction?: string,
  folder?: any,
  vehicule?: Vehicule,
  lieu?: string,
  date?: string,
  heure?: string,
  vitesse?: number,
  montant?: number,
  code?: string,
  numero?: string,
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}