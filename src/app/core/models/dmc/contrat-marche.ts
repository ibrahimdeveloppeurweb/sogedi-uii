import { Avenant } from './avenant';
import { Marche } from './marche';
import { Groupe } from '../setting/groupe';
import { Ministere } from '../sap-mod/ministere';
import { Projet } from "../projet/projet";
import { Fournisseur } from '../tiers/fournisseur';
import { SousProjet } from '../projet/sous-projet';
import { Lot } from './lot';

export interface ContratMarche {
    id?: any,
    uuid?: any,
    code?: any,
    numero?: string,
    type?: string,
    montant?: number,
    retenueGarantie?: number,
    entreprise?: Fournisseur,
    mission?: Fournisseur,
    bureau?: Fournisseur,
    tiers?: Fournisseur[],
    projet?: Projet,
    dateD?: string,
    dateF?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDeleted?: boolean,
    etat?: string,
    folder?: any,
    dateSign?: string,
    chef?: Fournisseur,
    dureeP?: number,
    lot?: Lot,
    lots?: Lot[],
    sousProjets?: SousProjet[],
    typeAttributaire?: string,
    // maitreOeuvre?: Fournisseur,
    maitreOuvrage?: Ministere,
    maitreOuvrageD?: Groupe,
    marche?: Marche,
    contratSigne?: string,
    avenants?: Avenant[],
    montantActualise?: number,
    etatCourant: any,
    validation?: any[],
    dateSignT?: string,
    dateSignAC?: string,
    dateAM?: string,
    montantET?: number,
    montantMC?: number,
    ordreServices?: any[],
    documents?: any[]
    prcAvance?: number,
    prcPenalite?: number,
    risques?: any[]
    score?: number,
    couleur?: string
}
