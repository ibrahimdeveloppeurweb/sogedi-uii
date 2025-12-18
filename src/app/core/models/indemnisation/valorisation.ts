import { Fournisseur } from '../tiers/fournisseur';
import { Beneficiaire } from './beneficiaire';
import { Bien } from './bien';
import { Par } from './par';
export interface Valorisation {
  id?: any,
  uuid?: any,
  libelle?: any,
  code?: string,
  codeIdentifiant?: string,
  description?: any,
  beneficiaire?: Beneficiaire,
  indemnisation?: Par,
  date?: string,
  montant?: number,
  responsable?: any,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
  bien?: Bien
  file?: any,
  folder?: any,
  telResponsable?: string,
  cabinet?: Fournisseur,
  contactCabinet?: string
  statutVal?: string
  typeVal?: string
  dateVal?: string
  statut?: string
  etat?: string
  etatCourant: any
}
