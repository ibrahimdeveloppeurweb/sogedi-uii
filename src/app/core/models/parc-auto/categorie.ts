import { Vehicule } from "./vehicule";

export interface Categorie {
  uuid?: any,
  id?: any,
  libelle?: string,
  title?: string,
  conso?: number,
  vehicules?: Vehicule[],
  nbrPlace?: number,
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
