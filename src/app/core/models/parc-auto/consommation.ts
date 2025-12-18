import { CarteCarburant } from "./carte-carburant"
import { Vehicule } from "./vehicule"

export interface Consommation {
  uuid?: any,
  id?: any,
  montant?: number
  station?: string
  quantite?: number
  kilometrage?: number
  distance?: number
  date?: string
  vehicule?: Vehicule,
  typePaiement?: string
  carteCarburant?: CarteCarburant
  folder?: any
  code?: string
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
