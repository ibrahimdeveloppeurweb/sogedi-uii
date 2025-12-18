import { Ressource } from "../ressource/ressoure"
export interface BordereauPrix {
    uuid?: string,
    id?: number,
    code?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    codeGestion?: string,
    type?: any,
    ressource?: Ressource[]
    prixAchat?: number,
    unite?: string,
    ancienPrix?: number
}
