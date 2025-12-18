import { OptionValidation } from "../extra/option-validation"
import { Agent } from "./agent"

export interface Course{
  uuid?: any,
  id?: any,
  agent?: Agent,
  itineraires?: any,
  demandeur?: string,
  objet?: string,
  date?: string,
  folder?: any,
  heureD?: string,
  etatCourant?: OptionValidation,
  etat?: string,
  distance?: number,
  distanceM?: number,
  distanceT?: number,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
