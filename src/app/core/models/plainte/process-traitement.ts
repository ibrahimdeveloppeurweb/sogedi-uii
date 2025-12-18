import { CategoriePlainte } from "./categorie-plainte"
import { OptionProcess } from "./option-process"

export interface ProcessTraitement {
  uuid?: any;
  id?: number,
  code?: string,
  niveau?: string,
  categorie?: CategoriePlainte,
  optionProcesses?: any[],
  createdAt?: string
  updatedAt?: string
  create?: string
  update?: string
}
