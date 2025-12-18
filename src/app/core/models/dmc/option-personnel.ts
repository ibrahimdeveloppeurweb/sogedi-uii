import { DiplomeSelection } from "./diplome-selection";

export interface OptionPersonnel {
    id?: any,
    uuid?: any,
    code?: any,
    diplome?: DiplomeSelection,
    formation?: string,
    nbreProjet?: number,
    anneeEx?: number,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDeleted?: boolean,
}
