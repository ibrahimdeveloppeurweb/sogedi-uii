import { Direction } from "../setting/direction"
import { Categorie } from "./categorie"
import { Fournisseur } from "./fournisseur"

export interface DemandePrix {
    uuid?: string,
    id?: number,
    code?: string,
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    directions?: Direction[],
    dateEmission?: string,
    dateEcheance?: string,
    description?: string,
    famille?: string,
    sousFamille?: string,
    ressources?: any[],
    assigne?:string,
    tiers?: Fournisseur[]
    categorieTiers?: Categorie[],
    etat?: string,
    fournisseurs?: any[],
    options?: any
    direction?: string
}
