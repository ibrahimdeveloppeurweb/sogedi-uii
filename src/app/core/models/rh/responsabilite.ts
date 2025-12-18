
import { Objectif } from "./objectif";
import { OptionObjectif } from "./option-objectif";

export interface Responsabilite {
  uuid?: any;
  id?: any,
  libelle?: string,
  objectif?: Objectif,
  objectifs?: OptionObjectif[],
  options?: OptionObjectif[],
  indicateurs?: OptionObjectif[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
