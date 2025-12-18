import { Systeme } from "./systeme";

export interface Circuit {
  uuid?: any;
  id?: any,
  libelle?: string,
  value?: string,
  systeme?: Systeme,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
