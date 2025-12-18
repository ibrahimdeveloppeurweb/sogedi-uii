import { Projet } from "../projet/projet";
import { Fournisseur } from "../tiers/fournisseur";

export interface Caution {
    id?: any;
    uuid?: any;
    code?: string
    type?: string,
    entreprise?: string
    numero?: string,
    banque?: string,
    projet?: Projet
    nbJour: number,
    tiers?: Fournisseur
    representant?: string,
    etablissement?: any
    dateD?: string,
    dateF?: string,
    montant?: number,
    validation?: any,
    etatCourant?: any,
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
    folder?: any
}
