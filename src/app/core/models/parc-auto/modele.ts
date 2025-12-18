import { Marque } from "./marque"
import { Serie } from "./serie"

export interface Modele {
  uuid?: any,
  id?: any,
  libelle?: string,
  marque?: Marque,
  series?: Serie,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean,
  title?: string,
  detail?: string,
}
