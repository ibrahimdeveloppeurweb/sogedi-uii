import { Agent } from "../rh/agent";
import { Assurance } from "./assurance";
import { Carburant } from "./carburant";
import { Categorie } from "./categorie";
import { Chauffeur } from "./chauffeur";
import { Consommation } from "./consommation";
import { Contravention } from "./contravention";
import { Parc } from "./parc";
import { Reparation } from "./reparation";
import { Serie } from "./serie";
import { Vidange } from "./vidange";
import { Visite } from "./visite";

export interface Vehicule {
  id?: any,
  data?:any,
  uuid?: any,
  file?: any,
  folder?: any,
  code?: string,
  etat?: string,
  type?: string,
  date?: string,
  serie?: Serie,
  carte?: string,
  annee?: string,
  title?: string,
  modele?:string,
  marque?: string,
  detail?: string,
  chassis?: string,
  couleur?: string,
  puissance?: number,
  immatriculation?: string
  cout?: number,
  conso?:number,
  place?: number,
  montant?: number,
  nbVisite?: number,
  nbCourse?: number,
  nbVidange?: number,
  nbMission?: number,
  nbVehicule?: number,
  nbAgent?: number,
  nbPatente?: number,
  nbStationnement?: number,
  nbChauffeur?: number,
  nbRapport?: number,
  nbAssurance?: number,
  kilometrage?: number,
  nbReparation?: number,
  nbRepparation?: number,
  nbConsommation?: number,
  nbContravention?: number,
  parc?: Parc,
  listMission?: any,
  categorie?: Categorie,
  carburant?: Carburant,
  chauffeur?: Chauffeur,
  agent?: Agent,
  visites?: Visite[],
  vidanges?: Vidange[],
  assurances?: Assurance[],
  reparations?: Reparation[],
  consommations?: Consommation[],
  contraventions: Contravention[],
  isDelete: boolean,
  isEdit: boolean,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  list?: any,
  dateMiseC?: any
}
