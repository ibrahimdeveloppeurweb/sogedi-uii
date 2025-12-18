import { Agent } from "./agent";

export interface Bulletin {
  uuid?: any;
  id?: any,
  code?: string,
  agent?: Agent,
  mois?: string,
  date?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
  file?: any
}
