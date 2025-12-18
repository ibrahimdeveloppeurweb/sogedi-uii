import { Agent } from "./agent";
import { Absence } from "./absence";
import { Mission } from "./mission";
import { OptionValidation } from "../extra/option-validation";
import { Demande } from "./demande";
import { Validation } from "../extra/validation";

export interface Conge {
    uuid?: any;
    id?: any,
    code?: string,
    type?: string,
    agent?: Agent,
    // demarer?: string,
    absence?: Absence,
    missions?: Mission,
    list?: any,
    planification?: any,
    conges?: any,
    annee?: any,
    folder?: any,
    nbValidation?: number,
    etatCourant?: OptionValidation,
    jourConges?: number,
    etat?: string,
    debut?: string,
    fin?: string,
    nbJour?: null,
    debutD?: string,
    finD?: string,
    nbJourD?: null,
    createdAt?: string,
    updatedAt?: string,
    validatedAt?: string,
    create?: string,
    update?: string,
    validate?: string,
    demande?: Demande,
    isDelete?: boolean
    soldeDisponible?: number,
    validation?: Validation,
    description?: string
    stockReste?: number
}
