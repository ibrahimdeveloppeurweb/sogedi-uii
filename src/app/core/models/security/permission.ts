import { Path } from "./path";

export interface Permission {
  uuid?: any;
  id?: any,
  type?: string;
  nom?: string;
  paths?: Path[];
  createdAt?: string,
  updatedAt?: string,
  description?: string;
  create?: string,
  update?: string
}
