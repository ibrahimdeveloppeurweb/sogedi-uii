import { BordereauEnvoi } from "./bordereau-envoi";

export interface OptionBordereau {
  id?: any;
  uuid?: any;
  etat?: string;
  code?: string;
  designationPiece?: string;
  nbPieces?: number;
  description?: string;
  observations?: string;
  bordereau?: BordereauEnvoi;

  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
  folder?: any;
  isDelete?: boolean;
}
