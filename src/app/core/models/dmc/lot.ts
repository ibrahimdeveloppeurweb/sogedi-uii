import { DqeSimplifie } from './dqeSimplifie';
import { Projet } from "../projet/projet";
import { Direction } from '../setting/direction';
import { CapaciteFinanciere } from "./capacite-financiere";
import { Cautionnement } from "./cautionnement";
import { ChiffreAffaire } from "./chiffre-affaire";
import { Marche } from "./marche";
import { MaterielLot } from "./materiel-lot";
import { PersonnelLot } from "./personnel-lot";
import { ContratMarche } from './contrat-marche';
import { SousProjet } from '../projet/sous-projet';
import { Departement } from '../setting/departement';
import { Agent } from '../rh/agent';
import { Dq } from './dq';

export interface Lot {
    id?: any,
    uuid?: any,
    code?: any,
    pnd: any,
    offre?: string,
    existe?: string,
    numero?: string,
    projet?: Projet,
    // marche?: Marche,
    marches?: Marche[],
    capaciteFinanciere?: CapaciteFinanciere,
    cautionnement?: Cautionnement,
    chiffreAffaire?: ChiffreAffaire,
    designation?: string,
    delai?: number,
    longueur?: number,
    lng?: number,
    lat?: number,
    direction?: Direction,
    departement?: Departement,
    description?: string,
    type?: string,
    travaux?: string,
    surface?: number,
    adressDepart?: string,
    adressArrive?: string,
    kilometrage?: number,
    longitude?: number,
    latitude?: number,
    adresseDepart?: string,
    adresseArrivee?: string,
    adressDepartLat?: number,
    adressDepartLng?: number,
    adressArriveLat?: number,
    adressArriveLng?: number,
    montantChiffreCapacite?: number,
    montantLettreCapacite?: string,
    montantChiffreAffaire?: number,
    montantLettreAffaire?: string,
    montantChiffreCautionnement?: number,
    montantLettreCautionnement?: string,
    localites?: any
    personnels?: PersonnelLot[],
    materiels?: MaterielLot[],
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    isDeleted?: boolean,
    adresseDepartLat?: string,
    adresseDepartLng?: string,
    adresseArriveeLat?: string,
    adresseArriveeLng?: string,
    folder?: any,
    contratMission?: ContratMarche
    contratTravaux?: ContratMarche,
    chef?: Agent,
    assistant?: Agent
    dateRP?: string
    dateRD?: string,
    dq?: Dq[],
    structure?: string,
    membres?: any[],
    itineraires?: any[],
    dateD?: string,
    dateF?: string,
    groupe?: any,
    contexte?: string,
    tauxCD?: number,
    tauxP?: number,
    tauxF?: number,
    itineraireE?: number,
    itineraireA?: number,
    videoDemarrage?: string,
    videoExecution?: string,
    videoFin?: string,
    etat?: string,
    hauteur?: number,
    budget?: number,
    pointD?: string,
    pointA?: string,
    nature?: string,
    dateAchevement?: string,
    dqeSimplifies?: DqeSimplifie[],
    largeur?: number,
    nbrTravee?: number,
    appuis?: any,
    fondation?: any
    lot?: any,
    sousProjets?: SousProjet[],
    nouveau?: string
}
