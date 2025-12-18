import { Annee } from "../setting/annee";
import { GroupeProjet } from "./groupe-projet";

export interface Programme {
    id?: any;
    uuid?: any;
    type?: string;
    dateD?: string;
    dateF?: string;
    etat?: string;
    libelle?: string;
    code?: string;
    projets: GroupeProjet[];
    projetV: GroupeProjet[];
    projetR: GroupeProjet[];
    annee: Annee;
    createdAt?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
    title?: string;
    details?: string;
    isDelete?: boolean;
}
