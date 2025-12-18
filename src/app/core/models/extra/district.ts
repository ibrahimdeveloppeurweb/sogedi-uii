import { Region } from "./region";

export interface District {
  uuid?: any;
  id?: any,
  libelle?: string,
  regions?: Region[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
}
