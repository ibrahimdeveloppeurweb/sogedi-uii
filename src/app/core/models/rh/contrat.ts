
import { Grade } from "./grade";
import { Salaire } from "./salaire";
import { Fonction } from "./fonction";
import { Service } from "../setting/service";
import { Direction } from "../setting/direction";
import { OptionValidation } from "../extra/option-validation";
import { Agent } from "./agent";
import { Resiliation } from "./resiliation";
import { Categorie } from "./categorie";
import { Departement } from "../setting/departement";

export interface Contrat {
    uuid?: any;
    id?: any,
    etat?: string,
    code?: string,
    agent?: Agent,
    type?: string,
    dateD?: string,
    dateF?: string,
    dateSign?: string,
    grade?: Grade,
    categorieRh: Categorie,
    fonction?: Fonction,
    superieur?: Agent,
    service?: Service,
    salaire?: Salaire,
    direction?: Direction,
    departement?: Departement,
    groupe?: any,
    montant?: number,
    etatCourant?: OptionValidation,
    folder?: any,
    resiliation?: Resiliation,
    modePaiement?: string,
    typePaiement?: string,
    description?: string,
    statusTemps?: string,
    structure?: string,
    heureD?: string,
    heureF?: string,
    debutP?: string,
    resilieAt?: string,
    finP?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,

    prime?: any,
    timeDifference ?: number,
    secondsToDday ?: number,
    minutesToDday ?: number,
    hoursToDday ?: number,
    daysToDday ?: number,
    isDelete?: boolean
}
