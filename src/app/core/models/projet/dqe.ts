import { OptionValidation } from "../extra/option-validation";

export interface Dqe {
  id?: any,
  uuid?: any,
  code?: any,
  text?: string,
  libelle?: string,
  totalDqe?: string,
  nbrlignes?: number,
  projet?: any,  options?: OptionDqe[],
  liaisons?: OptionLiaison[],
  etatCourant?: OptionValidation,
  isValidate?: boolean,
  executant?: any;
  createdAt?: string,
  etat?: string,
  updatedAt?: string,
  create?: string,
  update?: string
}

export interface OptionDqe {
  id?: any;
  uuid?: any;
  code?: string;
  numero?: string;
  designation?: string;
  text?: string;
  priorite?: string;
  libelle?: string;
  unite?: string;
  prix?: number;
  quantite?: number;
  total?: number;
  level?: number;
  parent?: any;
  niveau?: number;
  duration?: number;
  ordre?: string;
  progress?: number;
  isSection?: boolean;
  dateD?: string;
  dateF?: string;
  canDelete?: boolean;
  start_date?: any;
  end_date?: any;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}
export interface OptionLiaison {
  id?: any;
  uuid?: any;
  source?: number;
  target?: number;
  type?: number;
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}
