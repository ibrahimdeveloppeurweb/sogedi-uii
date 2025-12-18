import { DecompteZero } from "../projet/decompte-zero";
import { Financement } from "../dmc/financement";
import { Os } from "../dmc/os";
import { Marche } from "../dmc/marche";
import { Dossier } from "../projet/dossier";
import { FacturationMod } from "./facturation-mod";
import { Convention } from "../dmc/convention";
import { Avenant } from "./avenant";

export class Alerte {
    id?: any;
    uuid?: any;
    type?: string;
    code?: string;
    alerte?: number;
    create?: string;
    update?: string;
    createdAt?: string;
    updatedAt?: string;
    convention?: Convention;
    ordresServices?: Os[];
    decompteZeros?: DecompteZero[];
    factures?: FacturationMod[];
    dossiers?: Dossier[];
    avenant?: Avenant;
    financements?: Financement[];
    marches?: Marche[];
    lu?: string;
}
