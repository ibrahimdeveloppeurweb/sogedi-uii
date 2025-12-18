import { Journee } from "./journee";
import { Tresorerie } from "./tresorerie";

export interface Approvisionnement {
  uuid?: any;
  id?: any,
  code?: string,
  motif?: string,
  montant?: string,
  etat?: string,
  mode?: string,
  source?: string,
  date?: string,
  numero?: string,
  libelle?: string,
  journee?: Journee,
  emetteur?: Tresorerie,
  recepteur?: Tresorerie,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
