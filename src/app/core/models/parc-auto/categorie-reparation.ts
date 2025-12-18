import { Reparation } from "./reparation"

export interface CategorieReparation {
  uuid?: any,
  id?: any,
  libelle?: string
  title?: string
  reparations?: Reparation[]
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
