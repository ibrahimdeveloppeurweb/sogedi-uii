import { Stock } from "../ressource/stock";

export interface Inventaire{
  statut: string;
  code: string;
  uuid?: any,
  id?: any,
  dateDebut?: string,
  dateFin?: string,
  stocks: Stock[],
  createdAt?: string,
  updatedAt?: string,
  create?: string,
  update?: string,
  isDelete?: boolean
}
