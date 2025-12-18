import { Sanction } from "./sanction"
import { Explication } from "./explication"

export interface Pv{
  uuid?: any,
  id?: any,
  code?: string,
  explication?: Explication,
  sanction?: Sanction,
  note?: number,
  folder?: any,
  isDelete?: boolean,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
