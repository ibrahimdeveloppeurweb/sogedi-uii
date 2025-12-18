import { Convention } from "../dmc/convention";

export interface Avenant {
    id?: any;
    uuid?: any;
    type?: string;
    date?: string;
    etat?: string;
    objet?: string;
    avenant?: number;
    montant?: number;
    observation?: string;
    convention?: Convention;
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
}
