import { OptionValidation } from "../extra/option-validation";
import { Dqe, OptionDqe } from "./dqe";

export interface PlanningExecutionTravaux {
    id?: any;
    code?: any,
    uuid?: any;
    text?: string;
    libelle?: string;
    totalDqe?: string;
    nbrlignes?: number;
    options?: OptionDqe[],
    dqe?: Dqe,
    liaisons?: any[],
    projet?: any,
    validation?: any,
    etatCourant?: OptionValidation,
    isValidate?: boolean;
    executant?: any;
    createdAt?: string;
    etat?: string;
    updatedAt?: string;
    create?: string;
    update?: string;
  }