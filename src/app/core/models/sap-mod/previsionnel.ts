import { GroupeProjet } from "../projet/groupe-projet";
import { OptionPrevisionel } from "./option-previsionnel";
import { Planning } from "./planning";

export interface Previsionnel {
    uuid?: any;
    id?: any;
    code?: string;
    numero?: string;
    projet?: GroupeProjet;
    annee?: string;
    periode?: string;
    ecart?: number;
    cumule?: number;
    planning?: Planning;
    observation?: string;
    options?: OptionPrevisionel[];
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
}
