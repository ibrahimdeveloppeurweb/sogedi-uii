import { Agent } from "../rh/agent";

export interface AlerteZone {
  id?: number;
  uuid?: string;
  code?: string;
  libelle: string;
  niveau_gravite: NiveauGravite;
  etat: EtatAlerte;
  description?: string;
  lng: number;
  lat: number;
  zone?: ZoneIndustrielle;
  entreprise?: Entreprise;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  files?: AlerteFile[];
  folder?: any;
  agent_assigne?: Agent;
  priorite?: string;
  date_limite?: string;
  contact_sur_site?: string;
  actions_immediates?: string[];
  date_assignation?: string;
  rapport_traitement?: any
  actions?: AlerteAction[];
  photos?: AlertePhoto[];
}

export type NiveauGravite = 'Mineur' | 'Modéré' | 'Grave' | 'Critique';

export type EtatAlerte = 'En cours' | 'En attente' | 'Traité';

export interface ZoneIndustrielle {
  id?: number;
  uuid?: string;
  libelle: string;
  description?: string;
  superficie?: number;
  adresse?: string;
  lng?: number;
  lat?: number;
  entreprises_count?: number;
  alertes_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Entreprise {
  id?: number;
  uuid?: string;
  nom: string;
  nom_commercial?: string;
  secteur_activite?: string;
  telephone?: string;
  email?: string;
  adresse?: string;
  contact_urgence?: string;
  zone?: ZoneIndustrielle;
  created_at?: string;
  updated_at?: string;
}

export interface AlerteFile {
  id?: number;
  uuid?: string;
  name: string;
  original_name: string;
  path: string;
  extension: string;
  size: number;
  mime_type: string;
  url?: string;
  created_at?: string;
}

export interface AlertePhoto {
  id?: number;
  uuid?: string;
  name: string;
  path: string;
  url?: string;
  thumbnail_url?: string;
  description?: string;
  created_at?: string;
}

export interface AlerteZoneFilters {
  zoneUuid?: string;
  entrepriseUuid?: string;
  niveauGravite?: NiveauGravite;
  etat?: EtatAlerte;
  dateDebut?: string;
  dateFin?: string;
  limit?: number;
  search?: string;
  orderBy?: string;
  orderDirection?: 'ASC' | 'DESC';
}

export interface AlerteZoneDashboard {
  total: number;
  en_cours: number;
  en_attente: number;
  traite: number;
  mineur: number;
  modere: number;
  grave: number;
  critique: number;
  alertes_recentes?: AlerteZone[];
  zones_actives?: ZoneStats[];
  entreprises_actives?: EntrepriseStats[];
}

export interface ZoneStats {
  zone: ZoneIndustrielle;
  total_alertes: number;
  alertes_actives: number;
  alertes_critiques: number;
  pourcentage: number;
}

export interface EntrepriseStats {
  entreprise: Entreprise;
  total_alertes: number;
  alertes_actives: number;
  alertes_critiques: number;
  pourcentage: number;
}

export interface AlerteZoneStatistiques {
  repartition_par_gravite: {
    mineur: number;
    modere: number;
    grave: number;
    critique: number;
  };
  repartition_par_etat: {
    en_cours: number;
    en_attente: number;
    traite: number;
  };
  total_alertes: number;
  periode: string;
  evolution_temporelle?: EvolutionTemporelle[];
  temps_moyen_traitement?: number;
  zones_les_plus_actives?: ZoneStats[];
  entreprises_les_plus_actives?: EntrepriseStats[];
}

export interface EvolutionTemporelle {
  periode: string;
  total: number;
  mineur: number;
  modere: number;
  grave: number;
  critique: number;
  en_cours: number;
  en_attente: number;
  traite: number;
}

export interface AlerteMarker {
  uuid: string;
  lat: number;
  lng: number;
  libelle: string;
  niveau_gravite: NiveauGravite;
  etat: EtatAlerte;
  zone?: string;
  entreprise?: string;
  date_creation?: string;
  description?: string;
}

export interface AlerteAction {
  id?: number;
  uuid?: string;
  alerte_uuid: string;
  action_type: ActionType;
  description?: string;
  user_uuid?: string;
  user_name?: string;
  created_at?: string;
}

export type ActionType = 
  | 'CREATION'
  | 'VALIDATION' 
  | 'MISE_EN_ATTENTE'
  | 'MISE_EN_COURS'
  | 'TRAITEMENT'
  | 'ESCALADE'
  | 'REJET'
  | 'MODIFICATION'
  | 'SUPPRESSION';

export interface AlerteNotification {
  id?: number;
  uuid?: string;
  alerte_uuid: string;
  type: NotificationType;
  message: string;
  destinataire_uuid?: string;
  destinataire_email?: string;
  destinataire_phone?: string;
  envoye: boolean;
  date_envoi?: string;
  created_at?: string;
}

export type NotificationType = 
  | 'EMAIL'
  | 'SMS' 
  | 'PUSH'
  | 'WEBHOOK';

export interface AlerteZoneFormData {
  libelle: string;
  niveau_gravite: NiveauGravite;
  etat?: EtatAlerte;
  description?: string;
  lng?: number;
  lat?: number;
  zone_uuid?: string;
  entreprise_uuid?: string;
  contact_sur_site?: string;
  actions_immediates?: string[];
  files?: File[];
  photos?: File[];
}

export interface AlerteZoneResponse {
  success: boolean;
  message?: string;
  data?: AlerteZone;
  errors?: any;
  code?: number;
}

export interface AlerteZoneListResponse {
  success: boolean;
  message?: string;
  data?: AlerteZone[];
  errors?: any;
  code?: number;
  pagination?: {
    current_page: number;
    total_pages: number;
    total_items: number;
    per_page: number;
  };
}

export interface AlerteZoneDashboardResponse {
  success: boolean;
  message?: string;
  data?: AlerteZoneDashboard;
  errors?: any;
  code?: number;
}

export interface AlerteZoneStatistiquesResponse {
  success: boolean;
  message?: string;
  data?: AlerteZoneStatistiques;
  errors?: any;
  code?: number;
}