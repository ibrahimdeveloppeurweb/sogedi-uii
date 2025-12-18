import { Ligne } from "../budget/ligne";
import { Convention } from "../dmc/convention";
import { Financement } from "../dmc/financement";
import { Marche } from "../dmc/marche";
import { Ministere } from "../sap-mod/ministere";
import { Groupe } from "../setting/groupe";
import { Pnd } from "./pnd";
import { Programme } from "./programme";
import { Projet } from "./projet";

export interface GroupeProjet {
  id?: any;
  uuid?: any;
  code?: string;
  numero?: string;
  libelle?: string;
  programme?: Programme;
  liaisonPnd?: string;
  pnd?: Pnd;
  bailleurs?: any;
  cout?: number;
  maitre?: any;
  dateD?: string;
  dateF?: string;
  ligne?: Ligne;
  budget?: any;
  groupe?: Groupe;
  convention?: Convention;
  type?: string;
  nature?: string;
  pays?: string;
  membres?: any[];
  file?: any,
  folder?: any,
  etat?: string;
  duree?: string;
  tauxF?: number;//TAUX D'EXECUTION FINANCIERE
  tauxP?: number;//TAUX D'EXECUTION PHYSIQUE
  tauxVE?: number;//TAUX DE VITESSE D'EXECUTION
  tauxCD?: number;//TAUX DE CONSOMMATION DE DELAI
  nbrDE?: number;//NONBRE DE DECOMPTE EMIS
  nbrDP?: number;//NONBRE DE DECOMPTE PAYE
  nbrP?: number;//NOMBRE DE PROJET
  nbrPA?: number;//NOMBRE DE PROJET ACHEVE
  nbrPT?: number;//NOMBRE DE PROJET TERMINE
  nbrPE?: number;//NOMBRE DE PROJET EN COURS
  nbrPS?: number;//NOMBRE DE PROJET SUSPENDU
  montantP?: number;//MONTANT TOTAL DE PROJETS
  montantPA?: number;//MONTANT TOTAL DE PROJET ACHEVE
  montantPT?: number;//MONTANT TOTAL DE PROJET TERMINE
  montantPE?: number;//MONTANT TOTAL DE PROJET EN COURS
  montantPS?: number;//MONTANT TOTAL DE PROJET SUSPENDU
  montantDE?: number;//MONTANT TOTAL DE DECOMPTE EMIS
  montantDEP?: number;//MONTANT TOTAL DE DECOMPTE EMIS PAYE
  indicateur?: number;
  data?: any;
  avenant?: any;
  marches?: Marche[];
  projets?: Projet[];
  financement?: Financement;
  create?: string;
  update?: string;
  createdAt?: string;
  updatedAt?: string;
  isDelete?: boolean;
  maitreO?: Ministere;
}
