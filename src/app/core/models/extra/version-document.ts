import { Document } from './document'

export interface VersionDocument {
  uuid?: any;
  id?: any,
  version?: number,
  document?: Document,
  etat?: string,
  etatCourant: any,
  validation?: any[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
