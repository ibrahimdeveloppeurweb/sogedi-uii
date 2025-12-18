
import { Agent } from "./agent";
import { Contrat } from "./contrat";
import { Annee } from "../setting/annee";
import { Evaluation } from "./evaluation";
import { Responsabilite } from "./responsabilite";

export interface Objectif {
  uuid?: any;
  id?: any,
  agent?: Agent,
  contrat?: Contrat,
  evaluation?: Evaluation,
  annee?: Annee,
  responsabilites?: Responsabilite[],
  moyens?: Moyen[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
export interface Moyen {
  uuid?: any;
  id?: any,
  libelle?: string
  options?: any[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
