import { Dq } from '../dmc/dq';
import { Projet } from './projet';

export interface RapportProjet {
  uuid?: any;
  id?: any;
  dq?: Dq;
  code?: any;
  hse?: string;
  type?: string;
  date?: string;
  point?: string;
  projet?: Projet;
  libelle?: string;
  validate?: string;
  solution?: string;
  difficulte?: string;
  accidentTravail?: string;
  dateRealisationA?: string;
  typeEnregistrement?: string;
  emplois?: any;
  matrices?: any;
  situations?: any;
  disposition?: any;
  consistance?: any;
  etatCourant?: any;
  deplacements?: any;
  indemnisations?: any;
  avenantRapport?: any;
  objectifRapport?: any;
  solutionRapport?: any;
  ouvrageRealises?: any;
  lineaireRealises?: any;
  devisQuantitatif?: any;
  difficulteRapport?: any;
  avancementTravaux?: any;
  descriptionRapports?: any;
  realisationRapports?: any;
  recapitulatifAvancements?: any;

  // avenants?: any;
  // objectifs?: any;
  // solutions?: any;
  // difficultes?: any;

  
  tpges?: number;
  acTaux?: number;
  amTaux?: number;
  ancTaux?: number;
  gravite?: number;
  opgesTaux?: number;
  frequence?: number;
  arretNbre?: number;
  nbrSalarie?: number;
  heurePerdu?: number;
  heureTravail?: number;
  arretNotNbre?: number;
  nbSalarieCnps?: number,
  nbSigneConduite?: number,
  lineaireRealise?: number;
  nbSalarieContrat?: number,
  tauxTravauxGlobal?: number;
  tauxExecutionGlobal?: number;
  file?: any,
  folder?: any,
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}
