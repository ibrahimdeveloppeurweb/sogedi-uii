
import { OptionDqe } from "./option-dqe";
import { ModeleDqSap } from './modele-dq-sap';
import { Convention } from "../dmc/convention";
import { OptionValidation } from "../extra/option-validation";

export interface Dqe {
    uuid?: any;
    id?: any;
    numero?: string;
    libelle?: string;
    date?: string;
    etatCourant?: OptionValidation,
    convention?: Convention;
    options?: OptionDqe[]
    montantHt?: number;
    montantTtc?: number;
    isEdit?: boolean;
    createdFromModel?: string
    modele?: ModeleDqSap;
    isDelete?: boolean;
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
}
