import { Reception } from "./reception"

export interface Commande {
    uuid?: string,
    id?: number,
    code?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    libelle?: string,
    date?: string,
    dateLivraison?: string,
    type?: string,
    etatCourant?: any,
    description?: string,
    CategorieRessource?: string,
    projet?: string,
    tiers?: any,
    etat?: string,
    selectinnDevis?: string,
    totalGeneral?: number,
    devis: any,
    options: any[]
    fournisseur: any
    receptions: Reception[]
}
