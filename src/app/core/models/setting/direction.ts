import { Agent } from "../rh/agent";
import { Groupe } from "./groupe";

export interface Direction {
  uuid?: any;
  id?: any,
  chef?: Agent,
  adjoint?: Agent,
  assistant?: Agent,
  groupe?: Groupe,
  libelle?: string,
  sigle?: string,
  title?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
