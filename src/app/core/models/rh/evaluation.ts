
import { Agent } from "./agent";
import { Contrat } from "./contrat";
import { Annee } from "../setting/annee";
import { Responsabilite } from "./responsabilite";
import { Objectif } from "./objectif";

export interface Evaluation {
  uuid?: any;
  id?: any,
  agent?: Agent,
  etat?: string,
  contrat?: Contrat,
  annee?: Annee,
  objectif?: Objectif,
  responsabilites?: Responsabilite[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
