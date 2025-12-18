import { VersionDocument } from './version-document'

export interface Document {
  uuid?: any;
  id?: any,
  libelle?: string,
  numDoc?: string,
  numOrdre?: number,
  modeTransmission?: string,
  dateTransmission?: string,
  description?: string,
  etat?: string,
  versions?: VersionDocument[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  latestVersion?: any
}
