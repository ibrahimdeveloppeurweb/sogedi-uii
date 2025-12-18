import { Vehicule } from "./vehicule"

export interface Carburant {
  uuid?: any,
  id?: any,
  libelle?: string,
  montant?: number,
  vehicules?: Vehicule[]
  title?: string,
  detail?: string,
  createdAt?: string,
  updatedAt?: string,
  isDelete?: boolean,
  create?: string,
  update?: string
}
