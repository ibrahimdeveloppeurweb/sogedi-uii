import { Bien } from "./bien";
import { Beneficiaire } from "./beneficiaire";
import { Compensation } from "./compensation";
import { Valorisation } from "./valorisation";

export interface RapportIndemnisation {
    uuid?: any,
    id?: any,
    file?: any,
    folder?: any,
    Biens?: Bien,
    objet?: string,
    budget?: number,
    montant?: number,
    create?: string,
    update?: string,
    libelle?: string,
    contexte?: string,
    createdAt?: string,
    updatedAt?: string,
    indemnisation?: any,
    description?: string,
    dateRapport?: string,
    beneficiaires?: Beneficiaire,
    valorisations?: Valorisation,
    compensations?: Compensation
  }
