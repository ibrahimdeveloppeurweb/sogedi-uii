import { DepartementRegion } from "./departement-region";

export interface Region {
  uuid?: any;
  id?: any,
  libelle?: string,
  departementRegions?: DepartementRegion[]
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
