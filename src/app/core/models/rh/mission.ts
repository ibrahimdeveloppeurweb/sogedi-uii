
import { OptionLigne } from "../budget/option-ligne"
import { Agent } from "./agent"
import { Demande } from "./demande"
import { ProgrammeRh } from "./programme-rh"
import { RapportMission } from "./rapport-mission"
import { RepportMission } from "./repport-mission"
import { Projet } from "../projet/projet"
import { Nature } from "./nature"
import { Vehicule } from "../parc-auto/vehicule"
import { Validation } from "../extra/validation"

export interface Mission{
  uuid?: any,
  id?: any,
  list?: any,
  code?: string,
  libelle?: string,
  motif?: string,
  objet?: string,
  contexte?: string,
  projet?: Projet,
  projets?: Projet[],
  type?: string,
  clot?: string,
  motifA?: string,
  annuler?: string,
  risque?: string,
  assigned?: string,
  assignedAt?: string,
  chauffeur?: string,
  assignation?: string,
  typeV?: string,
  nbV?: number,
  nbParticipants?: number,
  nbJ?: number,
  cout?: number,
  dist?: number,
  transport?: number,
  agent?: Agent,
  natures?: Nature[],
  vehicule?: Vehicule,
  demande?: Demande,
  ligne?: OptionLigne,
  participants?: any[],
  calendrierMissions?: any[],
  resultatMissions?: any[],
  optionsV?: any[],
  planification?: ProgrammeRh,
  validation?: Validation,
  rapport?: RapportMission,
  repports?: RepportMission[],
  plan?: string,
  direction?: string,
  note?: any,
  folder?: any,
  etatCourant?: any,
  debut?: string,
  etat?: string,
  fin?: string,
  isPrintS?: boolean,
  isPrintD?: boolean,
  distance?: number,
  distanceM?: number,
  distanceT?: number,
  distanceC?: number,
  distanceCM?: number,
  distanceCT?: number,
  options?: any,
  itineraires?: any[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  annulerAt?: string,
  annule?: string,
  isDelete?: boolean,
  title? : string,
  text? : string,
  montant?: number,
  montantPrime?: number,
  montantCarbu?: number,
  statut?: string,
  dateDebut?: Date;
  dateFin?: Date;
  ligneCarburant?: any;
  isProlonge?: any
}
