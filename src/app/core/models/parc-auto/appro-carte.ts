import { Approvisionnement } from "./approvisionnement";
import { CarteCarburant } from "./carte-carburant";

export interface ApproCarte {
  uuid?: any,
  id?: any,
  montant?: number
  carteCarburant?: CarteCarburant,
  approvisionnement?: Approvisionnement,
  code?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean,
  title?: string,
  detail?: string,
}
