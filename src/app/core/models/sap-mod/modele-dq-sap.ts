import { RessourceDqSap } from "./ressource-dq-sap";

export interface ModeleDqSap {
  id?: any,
  uuid?: any,
  code?: any,
  libelle?: string,
  ressources?: RessourceDqSap[],
  devisQuantitatifs?: any[],
  canBeDeleted?: boolean,
  lots?: any[]
}
