import { Agent } from "./agent";
import { OptionCarriere } from "./option-carriere";

export interface Carriere {
  uuid?: any;
  id?: any,
  code?: string,
  agent?: Agent,
  experiences?: OptionCarriere[],
  formations?: OptionCarriere[],
  competences?: OptionCarriere[],
  options?: OptionCarriere[],
  langues?: OptionCarriere[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
