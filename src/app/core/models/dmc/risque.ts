import { ContratMarche } from "./contrat-marche";

export interface Risque {
    id?: any,
    uuid?: any,
    code?: any,
    categorie?: string,
    libelle?: string,
    niveau?: string,
    impact?: string,
    probabilite?: string,
    score?: number,
    couleur?: string,
    marche?: ContratMarche,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string
}
