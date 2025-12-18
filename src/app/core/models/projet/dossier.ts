import { Arrete } from "../indemnisation/arrete";
import { PvNegociation } from "../indemnisation/pv-negociation";
import { Attachement } from "../sap-mod/attachement";
import { AttachementProjet } from "./attachement-projet";
import { Constat } from "./constat";

export interface DossierPaiement {
  uuid?: any;
  id?: any;
  numero?: string;
  code?: string;
  etat?: string;
  validation?: any;
  constat?: Constat;
  attachement?: AttachementProjet;
  file?: any;
  etatCourant?: any;
  initiateur?: string;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  isDelete?: boolean;


  identifiant?: any;
  pap?: any;
  occupation?: any;
  par?: any;
  pv?: PvNegociation;
  arrete?: Arrete;
  folder?: any;
  nouveau?: string;
  documents?: any[];
  etapes?: any[];
  etatPaiement?: any;
  title?: string;
}
