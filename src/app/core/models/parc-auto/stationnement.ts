import { Facture } from "../sapmod/facture"

export interface Stationnement{
  uuid?: any,
  id?: any,
  numero?: string,
  date?: string,
  dateD?: string,
  dateF?: string,
  etat?: string,
  dateRen?: string,
  description?: string,
  vehicules?: any[],
  facture?: Facture,
  compagnie?: any
  folder?: any,
  isDelete: boolean,
  code?: string,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
