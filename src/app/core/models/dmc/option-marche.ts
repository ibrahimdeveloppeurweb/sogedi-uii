import { Etape } from "./etape";
import { Marche } from "./marche";

export interface OptionMarche {
  id?: any,
  uuid?: any,
  code?: any,
  libelle?: string,
  etat?: string,
  dateP?: string,
  dateR?: string,
  niveau?: number,
  marche?: Marche,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
