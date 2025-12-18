import { MaterielLot } from "./materiel-lot";
import { PersonnelLot } from "./personnel-lot";

export interface LotPersonnelMateriel {
    id?: any,
    uuid?: any,
    code?: any,
    lot?: string,
    action?: string,
    numeroLot?: string,
    offre?: string,
    personnel?: PersonnelLot[],
    materiel?: MaterielLot[],
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDeleted?: boolean,
}