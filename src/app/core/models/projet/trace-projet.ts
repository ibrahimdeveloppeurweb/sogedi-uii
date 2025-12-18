import { Projet } from "./projet";

export interface TraceProjet {
  uuid?: any;
  id?: any;
  libelle?: any;
  coordonnees?: any[];
  projet?: Projet;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  options?: any[],
  isDelete?: boolean;
}
