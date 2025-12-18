import { Financement } from "../dmc/financement";

export interface PrestationMod {
  uuid?: any;
  id?: any,
  code?: string,
  libelle?: string,
  financements?: Financement[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
