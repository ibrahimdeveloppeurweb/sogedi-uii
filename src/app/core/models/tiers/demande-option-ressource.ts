import { Ressource } from "../ressource/ressoure";

export interface DemandeOptionRessource {
    uuid?: string,
    id?: number,
    code?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    ressource?: Ressource[],
    qte?: number
}
