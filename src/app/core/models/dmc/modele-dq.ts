import { RessourceDQ } from "./ressource-dq";

export interface ModeleDQ {
    id?: any,
    uuid?: any,
    code?: any,
    libelle?: string,
    ressources?: RessourceDQ[],
    devisQuantitatifs?: any[],
    canBeDeleted?: boolean,
    lots?: any[]
}
