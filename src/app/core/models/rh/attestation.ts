import { Agent } from "./agent";

export interface Attestation {
    uuid?: any,
     id?: any,
     code?: string,
     demandeur?: string,
     type?: string,
     postesOccupes?: any[],
     agent?: Agent,
     libelle: any,
     motif?: any,
     validation?: any,
     folder?: any,
     createdAt?: string,    
     updatedAt?: string,
     validatedAt?: string,
     create?: string,
     list?: any,
     update?: string,
     validate?: string,
     isDelete?: boolean,
     etatCourant?: any;
     etat?: string,  
     congeMaternite?: boolean,
     nombreJoursConge?: number,
     dateDebutConge?: string,
     dateFinConge?: string,
     joursOuvrables?: number,
     joursTotal?: number,
     weekendsExclus?: number,
     joursFerias?: number,   


       
}
