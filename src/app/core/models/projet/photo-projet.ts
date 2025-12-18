import { Projet } from "./projet";
import { SousProjet } from "./sous-projet";

export interface PhotoProjet {
  id?: any;
  uuid?: any;
  file?: any,
  folder?: any,
  date?: string;
  create?: string;
  update?: string;
  projet?: Projet;
  sousProjet?: SousProjet;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  isDelete?: boolean;
}
