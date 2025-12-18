import { Type } from "./type";

export interface Categorie {
    uuid?: any,
    id?: any,
    libelle?: string,   
    createdAt?: string,
    updatedAt?: string,
    type?: Type,
    create?: string,
    update?: string,
    isDelete?: boolean,
    title?: string,
    detail?: string,
  }