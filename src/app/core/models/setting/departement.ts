import { Agent } from "../rh/agent";
import { Direction } from "./direction";

export interface Departement {
  uuid?: any;
  id?: any,
  chef?: Agent,
  adjoint?: Agent,
  assistant?: Agent,
  title?: string,
  direction?: Direction,
  libelle?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
