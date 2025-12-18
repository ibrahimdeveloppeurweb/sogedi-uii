import { OptionPvNegociation } from "./option-pv-negociation";

export interface PvNegociation {
  id: any,
  uuid?: any,
  code?: any,
  identifiant?: string,
  pap?: any,
  bien?: any,
  ong?: any,
  options?: OptionPvNegociation[],
  date?: string,
  etat?: string,
  folder?: any,
  create?: string,
  update?: string,
  createdAt: any,
  updatedAt: any,
  montant?: any
}
