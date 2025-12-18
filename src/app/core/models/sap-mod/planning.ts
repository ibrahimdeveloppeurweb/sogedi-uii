import { OptionValidation } from "../extra/option-validation";
import { Previsionnel } from "./previsionnel";

export interface Planning {
    uuid?: any;
    id?: any;
    code?: any;
    type?: string;
    dateD?: string;
    dateF?: string;
    debut?: string;
    fin?: string;
    anneeTitle?: string;
    anneeDetail?: string;
    anneeUuid?: string;
    periodeD?: string;
    periodeF?: string;
    annee?: any,
    data?: any,
    etat?: string;
    previsionnel?: Previsionnel[];
    etatCourant?: OptionValidation,
    validations?: any,
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
}
