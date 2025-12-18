import { Marche } from "../dmc/marche";
import { Convention } from "../dmc/convention";
import { Financement } from "../dmc/financement";
import { FacturationMod } from "../sap-mod/facturation-mod";

export interface Primature {
    uuid?: any,
    id?: any,
    code?: string,
    nom?: string,
    contact?: string,
    email?: string,
    adresse?: string,
    fax?: string,
    responsable?: string,
    contactResp?: string,
    emailResp?: string,
    ncc?: string,
    nrc?: string,
    libelle?: string,
    marches?: Marche[],
    conventions?: Convention[],
    facturations?: FacturationMod[],
    financements?: Financement[],
    file?: any,
    folder?: any,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    projets?: any[]
};
