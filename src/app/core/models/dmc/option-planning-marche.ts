import { PlanningMarche } from "./planning-marche"

export interface OptionPlanningMarche {
    uuid?: any,
    id?: any,
    planning?: PlanningMarche,
    libelle?: string,
    etat?: string,
    deadline?: string,
    dateRealisation?: string,
    options?: any[]
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    folder?: any
}
