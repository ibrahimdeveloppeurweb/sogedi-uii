import { Beneficiaire } from "./beneficiaire";
import { Bien } from "./bien";
import { Par } from "./par";
import { Valorisation } from "./valorisation";

export interface Compensation {
    id: any,
    uuid?: any,
    code?: any,
    libelle?: any,
    indemnisation?: Par,
    beneficiaire?: Beneficiaire
    montant?: any,
    statut?: any,
    dateC?: string,
    description?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDelete?: boolean,
    valorisation?: Valorisation
    folder?: any
    bien?: Bien,
    isValid?: string
}