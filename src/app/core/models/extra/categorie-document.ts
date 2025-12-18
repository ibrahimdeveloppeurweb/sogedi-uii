import { Document } from './document'

export interface CategorieDocument {
  uuid?: any;
  id?: any,
  code?: string,
  libelle?: string,
  documents?: Document[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
