import { Fournisseur } from "../tiers/fournisseur";
import { Marche } from "./marche";

export interface Paiement {
    uuid?: any;
    id?: any;
    marche?: Marche[],
    tiers?: Fournisseur[],
    date?: string,
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
}
