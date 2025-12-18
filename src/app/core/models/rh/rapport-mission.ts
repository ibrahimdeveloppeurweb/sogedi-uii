import { OptionValidation } from "../extra/option-validation";
import { Mission } from "./mission";

export interface RapportMission{
  uuid?: any,
  id?: any,
  code?: string,
  etat?: string,
  dateR?: string,
  recommandation?: string,
  nbLitre?: number,
  montantC?: number,
  montantR?: number,
  mission?: Mission,
  folder?: any,
  etatCourant?: OptionValidation,
  itineraires?: any[],
  options?: any[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
