import { Facture } from "../sapmod/facture";
import { Fournisseur } from "../tiers/fournisseur";
import { CarteCarburant } from "./carte-carburant";

export interface Approvisionnement {
  uuid?: any,
  id?: any,
  description?: string,
  montant?: number
  facture?: Facture,
  tiers?: Fournisseur,
  approCartes?: any,
  fournisseur?: any,
  code?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean,
  title?: string,
  detail?: string,
  missionDetails?:any
}
