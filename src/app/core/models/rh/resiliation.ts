import { Contrat } from "./contrat";

export interface Resiliation {
  uuid?: any;
  id?: any,
  motif?: string,
  date?: string,
  contrat?: Contrat,
  isDelete?: boolean,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
