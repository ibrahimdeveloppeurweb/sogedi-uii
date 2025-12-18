import { Modele } from "./modele"
import { Vehicule } from "./vehicule"

export interface Serie {
  uuid?: any,
  id?: any,
  libelle?: string,
  modele?: Modele,
  vehicules?: Vehicule,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean,
  title?: string,
  detail?: string,
}
