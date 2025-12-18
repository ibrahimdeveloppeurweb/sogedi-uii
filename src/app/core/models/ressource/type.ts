import { Ressource } from "./ressoure";

export interface Type {
    uuid?: any,
    id?: any,
    libelle?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDelete?: boolean,
    title?: string,
    detail?: string,
    ressources: Ressource[]
  }
