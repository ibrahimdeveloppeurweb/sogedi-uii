import { Projet } from "./projet";
import { VisiteChantier } from "./visite-chantier";
import { ReunionChantier } from "./reunion-chantier";

export interface PvExecution {
  id?: any;
  uuid?: any;
  code?: string;
  type?: string;
  date?: string;
  etat?: string;
  text?: string;
  lieu?: string;
  reserves?: any;
  title?: string;
  objet?: string;
  projet?: Projet;
  heureD?: string;
  heureF?: string;
  libelle?: string;
  structures?: any;
  ordreJours?: any;
  previsions?: any;
  etatCourant?: any;
  redaction?: string;
  participants?: any;
  dateReception?: string;
  visite?: VisiteChantier;
  reunion?: ReunionChantier;
  organismeInitiateur?: any;
  presidentSeance?: any;
  secretaireSeance?: any;
  description?: any;
  ordreJour?: any;
  file?: any,
  folder?: any,
  createdAt?: string;
  create?: string;
  updatedAt?: string;
  update?: string;
  details?: string;
}
