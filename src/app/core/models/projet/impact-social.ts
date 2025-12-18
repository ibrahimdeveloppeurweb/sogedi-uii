import { Projet } from "./projet";

export interface ImpactSocial {
  uuid?: any;
  id?: any;
  projet?: Projet;
  libelle?: string;
  description?: string;
  emplois?: any[];
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  isDelete?: boolean;
}
