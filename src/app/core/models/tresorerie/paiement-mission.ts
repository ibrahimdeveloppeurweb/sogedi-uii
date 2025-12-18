
import { Journee } from "./journee";
import { Mission } from "../rh/mission";
import { Tresorerie } from "./tresorerie";

export interface PaiementMission {
  uuid?: any;
  id?: any,
  etat?: string,
  code?: string,
  prime?: any,
  agent?: string,
  montant?: string,
  date?: string,
  mode?: string,
  motif?: string,
  mission?: Mission,
  tresorerie?: Tresorerie,
  journee?: Journee;
  libelle?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  fonctionnement?: string
}
