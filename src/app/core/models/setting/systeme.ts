import { Circuit } from "./circuit";
import { OptionSysteme } from "./option-systeme";

export interface Systeme {
  uuid?: any;
  id?: any,
  nb?: number,
  circuit?: Circuit,
  options?: OptionSysteme[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
