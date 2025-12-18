import { Commande } from "./commande";
import { Certificat } from "./certificat";

export interface Reception {
    uuid?: string,
    id?: number,
    code?: string,
    type: string,
    etat: string,
    date: string,
    status: string,
    libelle: string,
    commande: Commande,
    certificat: Certificat,
    description: string,
    prc?: number,
    create?: string,
    update?: string,
    createdAt?: string,
    updatedAt?: string,
    etatCourant?: any,
}
