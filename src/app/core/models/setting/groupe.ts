import { Agent } from "../rh/agent";

export interface Groupe {
  uuid?: any;
  id?: any,
  libelle?: string,
  type?: string,
  chef?: Agent,
  adjoint?: Agent,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
