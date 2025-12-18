import { Categorie } from "./categorie";

export interface Famille {
  uuid?: any,
  id?: any,
  libelle?: string,
  createdAt?: string,
  updatedAt?: string,
  categorie?: Categorie,
  type?: string,
  create?: string,
  update?: string,
  isDelete?: boolean,
  title?: string,
  detail?: string,
}
