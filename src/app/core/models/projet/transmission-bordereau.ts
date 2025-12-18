import { Agent } from "../rh/agent";
import { BordereauEnvoi } from "./bordereau-envoi";

export interface TransmissionBordereau {
  id?: any;
  uuid?: any;
  etat?: string;
  code?: string;
  niveau?: string;
  dateTransmission?: string;
  isActive?: boolean;

  bordereau?: BordereauEnvoi;
  agent?: Agent;

  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  folder?: any;
  isDelete?: boolean;
}
