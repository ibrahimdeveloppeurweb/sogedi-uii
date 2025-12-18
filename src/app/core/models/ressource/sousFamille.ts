import { Famille } from "./famille";


export interface SousFamille {
    uuid?: any,
    id?: any,
    libelle?: string,
    createdAt?: string,
    updatedAt?: string,
    famille?: Famille,
    create?: string,
    update?: string,
    type?: string,
    categorie?: string,
    isDelete?: boolean,
    title?: string,
    detail?: string,
  }