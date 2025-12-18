import { Fournisseur } from "../tiers/fournisseur";

export interface Par {
  id: any,
  uuid?: any,
  title?: any,
  code?: any,
  info?: any,
  projet?: any,
  ong?: Fournisseur,
  libelle?: string,
  dateDebut?: string,
  dateFin?: string,
  datePrevDebut?: string,
  datePrevFin?: string,
  montantE?: number,
  montant?: number,
  nbBen?: number,
  nbBiens?: number,
  tauxI?: number,
  responsable?: string,
  contactResponsable?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  description?: string,
  cabinet?: Fournisseur,
  contactCabinet?: string,
  pays?: string,
  statut?: string
  file?: any,
  folder?: any[]
  etat?: string
  event?: any[],
  nouveau?: string
}
