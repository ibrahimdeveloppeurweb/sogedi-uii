import { OptionBordereau } from "./option-bordereau";
import { Projet } from "./projet";

export interface BordereauEnvoi {
  id?: any;
  uuid?: any;
  etat?: string;
  code?: string;
  libelle?: string;
  dateEnvoi?: string;
  description?: string;
  emetteur?: string;
  destinataire?: string;
  posteDestinataire?: string;
  montant?: number;
  beneficiaire?: string;
  observations?: string;

  projet?: Projet;
  optionsBordereaux?: OptionBordereau[];
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  folder?: any;
  isDelete?: boolean;
}
