
import { Ressource } from "../ressource/ressoure";
import { Agent } from "./agent";

export interface Attribution {
    uuid?: any;
    id?: any,
    code?: string,
    agent?: Agent,
    ressource?: Ressource,
    type?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDelete?: boolean
}
