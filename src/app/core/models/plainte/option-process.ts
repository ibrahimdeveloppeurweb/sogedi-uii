import { CategoriePlainte } from "./categorie-plainte"
import { EtapeTraitement } from "./etape-traitement"
import { ProcessTraitement } from "./process-traitement"

export interface OptionProcess {
  id?: number,
  uuid?: string,
  code?: string,
  niveau?: string,
  etape?: EtapeTraitement,
  process?: ProcessTraitement,
  createdAt?: string
  updatedAt?: string
  create?: string
  update?: string
}
