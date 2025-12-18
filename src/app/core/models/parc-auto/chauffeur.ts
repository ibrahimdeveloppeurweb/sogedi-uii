
import { Agent } from "../rh/agent"
import { Contravention } from "./contravention"
import { Vehicule } from "./vehicule"

export interface Chauffeur {
  status: string
  uuid?: any,
  id?: any,
  permis?: string,
  motif?: string,
  code?: string,
  folder?: any,
  dateD?: string,
  dateF?: string,
  vehicule?: Vehicule,
  validitePermis?: string,
  typePermis?: string,
  disponibilite?: string,
  createdAt?: string,
  isDelete?: boolean,
  updatedAt?: string,
  nbContravention?: number,
  nbMission?: number,
  nbCourse?: number,
  agent?: Agent,
  chauffeur?: any,
  title?: string,
  detail?: string,
  vehicules?: Vehicule[],
  contraventions?: Contravention[],
  listMission?: any[],
  totalJoursMission?: number,
  create?: string,
  update?: string
}
