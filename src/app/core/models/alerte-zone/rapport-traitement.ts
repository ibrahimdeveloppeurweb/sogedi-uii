import { AlerteZone } from "./alerte-zone";
import { Agent } from "@core/models/rh/agent";

export interface RapportTraitement {
  id?: number;
  uuid?: string;
  code?: string;
  alerteZone: AlerteZone;
  agent: Agent;
  description: string;
  actions_entreprises?: string;
  recommandations?: string;
  duree_traitement?: string;
  ressources_utilisees?: string;
  cout_traitement?: number;
  date_debut_traitement?: string;
  date_fin_traitement?: string;
  observations?: string;
  mesures_preventives?: any[];
  suivi_requis?: boolean;
  date_prochaine_verification?: string;
  note_satisfaction?: number;
  probleme_resolu?: boolean;
  createdAt?: string;
  updatedAt?: string;
  folder?: any;
}

export interface RapportTraitementPayload {
  alerteZoneUuid: string;
  agentUuid: string;
  description: string;
  actions_entreprises?: string;
  recommandations?: string;
  duree_traitement?: string;
  ressources_utilisees?: string;
  cout_traitement?: number;
  date_debut_traitement?: string;
  date_fin_traitement?: string;
  observations?: string;
  mesures_preventives?: any[];
  suivi_requis?: boolean;
  date_prochaine_verification?: string;
  note_satisfaction?: number;
  probleme_resolu?: boolean;
}