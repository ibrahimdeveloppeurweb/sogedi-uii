import { Programme } from "../projet/programme";

export interface Annee {
  uuid?: any;
  id?: any,
  date?: string,
  libelle?: string,
  planifications?: Programme,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
