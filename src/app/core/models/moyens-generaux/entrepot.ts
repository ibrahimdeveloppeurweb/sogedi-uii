import { Validation } from "../extra/validation";
import { Agent } from "../rh/agent";

export interface Entrepot{
  code: string;
  uuid?: any,
  id?: any,
  libelle?: string,
  type?: string,
  chef?: Agent,
  ville?:string,
  sorties?: any[],
  validation?: Validation,
  etatCourant?: any,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
