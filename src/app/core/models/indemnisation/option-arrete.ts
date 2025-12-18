import { Arrete } from "./arrete";
import { Dossier } from "./dossier";

export interface OptionArrete {
  id: any,
  uuid?: any,
  code?: any,
  commune?: any,
  arrete?: Arrete,
  dossier?: Dossier,
  create?: string,
  update?: string,
  createdAt: any,
  updatedAt: any,
}
