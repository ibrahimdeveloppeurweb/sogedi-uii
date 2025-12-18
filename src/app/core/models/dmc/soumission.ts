import { Fournisseur } from "../tiers/fournisseur";
import { Lot } from "./lot";

export interface Soumission {
    uuid?: any,
    id?: any,
    code?: any,
    numero?: string,
    lot?: Lot,
    // soumissionnaire?: Fournisseur,
    type?: string,
    soumissionnaires?: Fournisseur[],
    dateS?: string,
    heureS?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    options?: any,
    folder?: any
};
