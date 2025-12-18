import { Dossier } from "./dossier";

export interface Arrete {
  id: any,
  date: any,
  par?: any,
  uuid?: any,
  etat?: any,
  code?: any,
  objet?: any,
  numero?: any,
  reprise?: string,
  montant?: number,
  dossiers: Dossier[],
  file?: any,
  folder?: any,
  create?: string,
  update?: string,
  createdAt: any,
  updatedAt: any,
  dossiersGroupedByCommuneAndCategory?: any,
  etatCourant: any,
  validation?: any,
  signed?: any
}
