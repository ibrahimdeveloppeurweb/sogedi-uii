
import { Validation } from "../extra/validation"
import { Mission } from "./mission"

export interface Prolongement{
  uuid?: any,
  id?: any,
  code?: any,
  fin?: string,
  etat?: string,
  motif?: string,
  mission?: Mission,
  validation?: Validation,
  note?: any,
  folder?: any,
  options?: any,
  etatCourant?: any,
  calendriers?: any[],
  nbJ?: number,
  dist?: number,
  distance?: number,
  distanceM?: number,
  distanceT?: number,
  distanceC?: number,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
