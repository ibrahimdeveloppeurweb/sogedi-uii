import { Validation } from "./extra/validation";
import { Agent } from "./rh/agent";


export interface Sortie{
  code: string;
  uuid?: any,
  id?: any,
  libelle?: string,
  motif?: string,
  objet?: string,
  contexte?: string,
  projet?: string,
  type?: string,
  agent?: Agent,
  options?: any[],
  validation?: Validation,
  etatCourant?: any,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
