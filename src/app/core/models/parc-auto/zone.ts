import { CarteCarburant } from "./carte-carburant"

export interface Zone {
  uuid?: any,
  id?: any,
  libelle?: string
  cartesCarburant?: CarteCarburant[]
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
