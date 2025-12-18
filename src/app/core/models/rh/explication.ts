import { Agent } from "./agent";


export interface Explication {
  id?: any,
  uuid?: any;
  code?: string,
  date?: string,
  dateR?: string,
  motif?: string,
  etat?: string,
  explication?: string,
  pv?: string,
  description?: string,
  agent?: Agent,
  initiateur?: Agent,
  folder?: any,
  isDelete?: boolean,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
