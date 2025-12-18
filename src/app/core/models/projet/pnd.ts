import { Annee } from "../setting/annee";
import { GroupeProjet } from "./groupe-projet";
import { Projet } from "./projet";

export interface Pnd {
  id?: any;
  uuid?: any;
  type?: string;
  detail?: string;
  projets?: Projet[];
  groupes?: GroupeProjet[];
  title?: string;
  duree?: string;
  numero?: string;
  annee?: Annee;
  anneeD?: string;
  anneeF?: string;
  libelle?: string;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  folder?: any;
  isDelete?: boolean;
}
