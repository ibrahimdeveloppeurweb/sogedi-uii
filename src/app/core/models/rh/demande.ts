import { Mission } from "./mission";
import { OptionValidation } from "../extra/option-validation";
import { Conge } from "./conge";
import { Validation } from "../extra/validation";

export interface Demande {
  uuid?: any;
  id?: any,
  type?: string,
  code?: string,
  etat?: string,
  conges?: Conge,
  mission?: Mission,
  etatCourant?: OptionValidation,
  validation?: Validation,
  createdAt?: string,
  updatedAt?: string,
  validatedAt?: string,
  create?: string,
  update?: string,
  validate?: string,
  isDelete?: boolean
  list?: any,
}
