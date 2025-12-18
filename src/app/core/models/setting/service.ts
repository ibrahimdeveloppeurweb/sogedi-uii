import { Agent } from "../rh/agent";
import { Departement } from "./departement";
import { Direction } from "./direction";
import { Groupe } from "./groupe";


export interface Service {
title: any;
  uuid?: any;
  id?: any;
  libelle?: string;
  departement?: Departement;
  direction?: Direction;
  groupe?: Groupe;
  chef?: Agent,
  adjoint?: Agent,
  createdAt?: string;
  updatedAt?: string;
  create?: string;
  update?: string;
}
