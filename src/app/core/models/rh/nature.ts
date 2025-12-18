import { Mission } from "./mission";

export interface Nature {
    uuid?: any;
    id?: any,
    code?: string,
    libelle?: string,
    missions?: Mission[],
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDelete?: boolean
}
