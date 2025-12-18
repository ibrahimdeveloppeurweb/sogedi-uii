import { CarteCarburant } from "./carte-carburant"

export interface TransfertCarte{
    uuid?: any,
    id?: any,
    date?: string,
    montant?: number,
    carteDebit?: CarteCarburant,
    carteCredit?: CarteCarburant,
    missionDetails?: any,
    identifiant?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string
  }
  