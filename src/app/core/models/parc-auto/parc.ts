import { Vehicule } from "./vehicule"

export interface Parc {
  status: string
  uuid?: any,
  id?: any,
  libelle?: string,
  ville?: string,
  commune?: string,
  quartier?: string,
  nbVehicule?: number,
  lng?:number,
  lat?:number,
  title?: string,
  isDelete?: boolean,
  vehicules?: Vehicule[]
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}
