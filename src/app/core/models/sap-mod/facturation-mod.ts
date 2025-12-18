import { Convention } from "../dmc/convention";
import { GroupeProjet } from "../projet/groupe-projet";
import { Attachement } from "./attachement";
import { Dqe } from "./dqe";

export interface FacturationMod {
    uuid?: any;
    id?: any;
    code?: string;
    type?: string;
    date?: string;
    etat?: string;
    valid?: string;
    status?: string;
    numero?: string;
    cadence?: string;
    libelle?: string;
    observation?: string;
    periodicite?: string;
    modePaiement?: string;
    typeFaturation?: string;
    modeFaturation?: string;
    tva?: number;
    count?: number;
    payer?: number;
    restant?: number;
    montant?: number;
    montantTtc?: number;
    montantTva?: number;
    montantHt?: number;
    produitHT?: number;
    produitTVA?: number;
    produitTTC?: number;
    pourcentage?: number;
    produitHTAvoir?: number;
    produitTTCAvoir?: number;
    tauxFacturation?: number;
    bailleur?: any;
    etatCourant?: any;
    validation?: any;
    projet?: GroupeProjet;
    convention?: Convention;
    attachements?: Attachement[];
    options?: OptionFacture[];
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
}

export interface OptionFacture {
    uuid?: any;
    id?: any;
    designation?: string;
    qte?: number;
    prix?: number;
    tva?: number;
    remise?: number;
    total?: number;
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
}
