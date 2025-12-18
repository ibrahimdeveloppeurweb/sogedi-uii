import { Chauffeur } from "./chauffeur";
import { Controle } from "./controle";
import { Vehicule } from "./vehicule";

export interface RapportVehicule {
  uuid?: any,
  code?: string,
  id?: any,
  dateD?: string,
  type?: string,
  etat?: string,
  dateF?: string,
  objet?: string,
  nivCarburant?: string,
  distance?: string,
  immatriculation?: any,
  vehicule?: Vehicule,
  controle?: Controle[],
  chauffeur?: Chauffeur,
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
