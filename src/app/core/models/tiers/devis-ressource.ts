import { DevisTiers } from "./devis";

export interface DevisRessource {
    uuid?: string,
    id?: number,
    code?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    devis?: DevisTiers,
    prixUnitaire?: number,
    quantite?: number,
    unite?: string,
    tva?: number,
    remise?: number,
    total?: number
}
