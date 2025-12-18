import { Agent } from "../rh/agent";

export interface Membre {
    id?: any;
    uuid?: any;
    type?: string;
    numero?: string;
    nom?: string;
    fonction?: string;
    contact?: string;
    email?: string;
    agent?: Agent;
    groupement?: string;
    entite?: any;
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
    isDelete?: boolean;
}
