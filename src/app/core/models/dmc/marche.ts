import { Bailleur } from './bailleur';
import { ProgrammeRh } from "../rh/programme-rh";
import { Groupe } from "../setting/groupe";
import { Lot } from "./lot";
import { Dao } from "./dao";
import { Ligne } from "../budget/ligne";
import { OptionMarche } from './option-marche';
import { PlanningMarche } from './planning-marche';

export interface Marche {
  uuid?: any,
  id?: any,
  date?: string,
  code?: string,
  title?: string
  numero?: string,
  objet?: string,
  source?: any,
  ligne?: Ligne,
  mode?: any,
  typeMarche?: any,
  plan?: any,
  autorite?: any,
  phase?: any,
  groupeProjet?: any,
  admission?: string,
  categorie?: string,
  liaisonGroupeProjet?: string,
  categoriePassation?: string,
  clause?: string,
  critere?: string,
  modalitePaiement?: string,
  modaliteSoumission?: string,
  presentation?: string,
  montant?: number,
  pourcentage?: number,
  publie?: boolean,
  typePlan?: string,
  titre?: string,
  part?: string,
  dateC?: string,
  heureC?: string,
  planning?: ProgrammeRh,
  planningMarche?: PlanningMarche,
  planningMarches?: PlanningMarche[],
  lots?: Lot[],
  options?: OptionMarche[],
  personnes?: any,
  groupe?: Groupe,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  etat?: string,
  dateL?: any,
  heureL?: any
  dao?: Dao,
  folder?: any,
  file?: any,
  allBailleurs: Bailleur[]
  ressources?: any
  bailleurs?: Bailleur[]
  dateRP?: string
  dateRD?: string
  dateR?: string,
  typeAO?: string,
  daoFile?: any,
  lettre?: any
}
