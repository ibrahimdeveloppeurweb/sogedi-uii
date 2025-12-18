import { OptionConstat } from "./option-constat";
import { Projet } from "./projet";

export interface Consistance {
  uuid?: any;
  id?: any;
  projet?: Projet;
  contenue?: string;
  existStructure?: string;
  structureChausses?: any[];
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  isDelete?: boolean;
}