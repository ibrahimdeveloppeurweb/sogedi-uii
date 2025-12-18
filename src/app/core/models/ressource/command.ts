import { Ressource } from "./ressoure"

export interface Command {
    uuid?: any,
    id?: any,
    code?: string,
    projet?: any,
    fournisseur?: any,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    etat?: number,
    date?: Date,
    montant?: number
    ressource?: Ressource
  }
  