import { Processe } from "./processe";

export interface Etape {
  id?: any,
  uuid?: any,
  code?: any,
  libelle?: string,
  processes?: Processe[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
