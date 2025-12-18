import { Agent } from "../rh/agent";
import { Departement } from "./departement";

export interface MailingList {
  uuid?: any;
  id?: any,
  libelle?: string,
  description?: string,
  agents?: Agent[],
  departement?: Departement,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
