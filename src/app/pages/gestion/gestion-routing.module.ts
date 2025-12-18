import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AbsenceComponent } from './absence/absence.component';
import { DmcComponent } from './dmc/dmc.component';
import { MemosComponent } from './memos/memos.component';
import { PlainteComponent } from '../plaintes/plainte/plainte.component';
import { ContratComponent } from './contrat/contrat.component';
import { MissionComponent } from './mission/mission.component';
import { AttestationComponent } from './attestation/attestation.component';
import { CongeComponent } from './conge/conge.component';
import { ElaborationListComponent } from './budget/elaboration/elaboration-list/elaboration-list.component';
import { PlanningListComponent } from './budget/planning/planning-list/planning-list.component';
import { MaintenanceComponent } from './maintenance/maintenance.component';
import { RecueilCompenent } from './besoin/recueil.component';

const routes: Routes = [
  {
    path: "absence", 
    component: AbsenceComponent,
  },
  {
    path: "absence", 
    component: AbsenceComponent,
  },
  {
    path: "memos", data: {preload: false}, component: MemosComponent
  },
  {
    path: "plainte", data: {preload: false}, component: PlainteComponent
  }, 
  {
    path: "contrats", data: {preload: false}, component: ContratComponent
  },
  {
    path: "missions", data: {preload: false}, component: MissionComponent
  },
   {
    path: "conges", data: {preload: false}, component: CongeComponent
  },
  {
    path: "attestations", data: {preload: false}, component: AttestationComponent
  },
  {
    path: "maintenances", data: {preload: false}, component: MaintenanceComponent
  },
  {
    path: "planning/budget", data: {preload: false}, component: PlanningListComponent
  },
  {
    path: "saisie/budget", data: {preload: false}, component: ElaborationListComponent
  },
  {
    path: "besoins", data: {preload: false}, component: RecueilCompenent
  },
  
  

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionRoutingModule { }
