import { Besoin } from "./besoin";

export interface Programme{
    uuid?: any,
    id?: any,
    annee?: any,
    libelle?: string,
    etat?: string,
    type?: string,
    detail?: string,
    besoins?: Besoin[],
    etatCourant?: any,
    debut?: string,
    fin?: string,
    nbMission?: number,
    montant?: number,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDelete?: boolean
  }
  