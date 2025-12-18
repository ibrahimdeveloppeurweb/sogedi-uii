

import { Contrat } from "./contrat";

export interface Salaire {
  uuid?: any;
  id?: any,
  code?: string,
  mode?: string,
  type?: string,
  montantS?:number,
  contrat?: Contrat,
  remuneration?: number,
  suplementaire?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
