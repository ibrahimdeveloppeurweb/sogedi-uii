import { Fournisseur } from './fournisseur';
export interface DevisTiers {
    uuid?: string,
    id?: number,
    code?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    date?: string,
    description?: string
    montant?: number,
    montantTTC?: number,
    montantHt?: number,
    montantRemise?: number,
    etat?: string,
    libelle?: string,
    fournisseur?: Fournisseur,
    ressources?: any[]
    tiers?: any
    budget?: any
    lignes?: any[]
    projet?: any
    totalGeneral?: number,
    etatCourant?: any
}
