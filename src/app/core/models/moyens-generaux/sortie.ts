import { Validation } from "../extra/validation";
import { Agent } from "../rh/agent";

export interface Sortie{
  code: string;
  uuid?: any,
  id?: any,
  libelle?: string,
  type?: string,
  agent?: Agent,
  sorties?: any[],
  validation?: Validation,
  etatCourant?: any,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
