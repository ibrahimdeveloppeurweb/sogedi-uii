import { GroupeProjet } from "../projet/groupe-projet";
import { PrestationMod } from "../sap-mod/prestation";
import { Bailleur } from "./bailleur";

export interface Financement {
    uuid?: any,
    id?: any,
    ami?: any,
    mod?: any,
    date?: string,
    numero?: string,
    devise?: string,
    valeur?: number,
    montantConvertir?: number,
    libelle?: string,
    montant?: number,
    mode?: string,
    entite?: any,
    prestations?: PrestationMod[],
    objectif?: string,
    bailleurs?: Bailleur[],
    bailleur?: Bailleur,
    groupe?: GroupeProjet,
    maitre?: any,
    folder?: any,
    options?: Option[],
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
};

export interface Option {
    uuid?: any,
    id?: any,
    emprunts: number,
    dons: number,
    tva: number,
    montantTva: number,
    paimentTva: number,
    bailleur?: Bailleur,
    libelle?: string,
    duree?: string,
    montant?: number,
    prc?: number,
    description?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
};

