import { OptionPersonnel } from "./option-personnel";

export interface PersonnelLot {
    id?: any,
    uuid?: any,
    position?: string,
    formation?: string,
    experiencePro?: string,
    experienceTravaux?: string,
    nbre?: number,
    nbreP?: number,
    optionPersonnels: OptionPersonnel[],
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDeleted?: boolean,
}
