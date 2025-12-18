import { Reception } from "./reception";

export interface Certificat {
    uuid?: string,
    id?: number,
    code?: string,
    date: string,
    libelle: string,
    reception: Reception,
    create?: string,
    update?: string,
    createdAt?: string,
    updatedAt?: string
}