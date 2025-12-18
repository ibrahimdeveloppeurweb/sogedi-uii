// import { Projet } from "@core/models/projet/projet";
// import { Dqe } from "./dqe";

import { ContratMarche } from "./contrat-marche";

export interface Avenant {
    id?: any;
    uuid?: any;
    // date?: number;
    objet?: string;
    // nature?: string;
    numero?: string;
    montant?: number;
    montantA?: number;
    observation?: number;
    incident?: string;
    // dqe?: any;
    file?: any,
    files?: any,
    // projet?: any;
    groupes?: any;
    engagements?: any;
    options?: any;
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
    contrat?: ContratMarche
    incidenceContrat?: string,
    typeIncidenceContrat?: string,
    dateD?: string,
    dateF?: string,
    dureeP?: string
    folder?: any,
    etat?: string,
    etatCourant: any,
    validation?: any[],
    lot?: any,
    devisQuantitatif?: any
}
