import { Permission } from "./permission";

export interface Path {
  uuid?: any;
  id?: any,
  libelle?: string;
  chemin?: string;
  nom?: string;
  permissions?: Permission[];
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
