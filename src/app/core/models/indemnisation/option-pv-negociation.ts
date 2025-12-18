import { PvNegociation } from "./pv-negociation";

export interface OptionPvNegociation {
  id: any,
  uuid?: any,
  code?: any,
  libelle?: any,
  montant?: number,
  pv?: PvNegociation,
  create?: string,
  update?: string,
  createdAt: any,
  updatedAt: any,
}
