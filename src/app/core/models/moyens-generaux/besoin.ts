import { Agent } from "../rh/agent";

export interface Besoin{
  traitement: string;
  uuid?: any,
  id?: any,
  libelle?: string,
  motif?: string,
  objet?: string,
  contexte?: string,
  projet?: string,
  type?: string,
  typeV?: string,
  agent?: Agent,
  nbV?: number,
  nbJ?: number,
  transport?: number,
  participants?: any[],
  calendrierMissions?: any[],
  resultatMissions?: any[],
  optionsV?: any[],
  planification?: any,
  note?: any,
  options?: any[],
  etatCourant?: any,
  debut?: string,
  fin?: string,
  itineraires?: any[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
