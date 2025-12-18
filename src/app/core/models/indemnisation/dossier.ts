import { PvNegociation } from "./pv-negociation";
import { Arrete } from "./arrete";

export interface Dossier {
  id: any;
  uuid?: any;
  code?: any;
  identifiant?: any;
  pap?: any;
  occupation?: any;
  par?: any;
  pv?: PvNegociation;
  arrete?: Arrete;
  etat?: string;
  folder?: any;
  nouveau?: string;
  documents?: any[];
  etapes?: any[];
  createdAt: any;
  updatedAt: any;
  etatPaiement?: any;
}
