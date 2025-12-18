import { Modele } from "./modele"

export interface Marque {
  uuid?: any,
  id?: any,
  libelle?: string,
  modeles?: Modele,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean,
  title?: string,
  detail?: string,
}
