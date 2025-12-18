import { Categorie } from "./categorie";

export interface SousCategorie {
    uuid?: any,
    id?: any,
    libelle?: string,
    categorie?: Categorie
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDelete?: boolean,
    title?: string,
    detail?: string,
  }