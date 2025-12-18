
  export interface Dq {
      id?: any,
      uuid?: any,
      code?: any,
      text?: string,
      libelle?: string,
      totalDqe?: string,
      nbrlignes?: number,
      lot?: any,
      projet?: any,
      options?: OptionDqe[],
      liaisons?: OptionLiaison[],
      isValidate?: boolean,
      isSection?: any,
      createdAt?: string,
      etat?: string,
      updatedAt?: string,
      create?: string,
      update?: string,
      type?: string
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
