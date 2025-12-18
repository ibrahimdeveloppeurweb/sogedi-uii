import { Facture } from "../sapmod/facture"
import { Reparation } from "./reparation"

export interface Rapport {
  uuid?: any,
  id?: any,
  data?:any
  rapport?: string
  date?: string
  reparation?: Reparation
  facture?: Facture
  code?: string
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  create?: string,
  update?: string
}
