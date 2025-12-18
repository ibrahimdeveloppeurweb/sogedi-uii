import { OptionValidation } from "../extra/option-validation";
import { Mission } from "./mission";

export interface RepportMission{
  uuid?: any,
  id?: any,
  code?: string,
  fin?: string,
  debut?: string,
  motif?: string,
  mission?: Mission,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean,
  options?: any[]
}
