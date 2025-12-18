import { Marche } from "./marche";

export interface Dao {
    id?: any,
    uuid?: any,
    code?: any,
    nbrAnneeChiffreAffaire?: number,
    nbrAnneeChiffreAffaireLettre?: string,
    nbrAnneesExerciceMinimum?: number,
    nbrAnneesExerciceMinimumLettre?: string,
    nbrProjetsRealisesMinimum?: number,
    nbrProjetsRealisesMinimumLettre?: string,
    marche?: Marche,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDeleted?: boolean,
    lettre?: string,
    instruction?: string,
    etat?: string,
    etatCourant?: any,
    validation?: any[]
}
