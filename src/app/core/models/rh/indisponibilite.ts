
import { Agent } from "./agent";
export interface Indisponibilite {
  uuid?: any;
  id?: any,
  code?: string,
  reference?: string,
  motif?: string,
  dateD?: string,
  dateF?: string,
  agent?: Agent,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
