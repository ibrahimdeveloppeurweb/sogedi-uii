import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RhComponent } from '@pages/parametre/rh/rh.component';
import { ContratListComponent } from './agent/contrat/contrat-list/contrat-list.component';
import { CongesListComponent } from './demande/conges/conges-list/conges-list.component';
import { RhDashboardComponent } from './rh-dashboard/rh-dashboard.component';

const routes: Routes = [
  {
    path: "agents",
    data: {preload: false},
    loadChildren: ()=> import("./agent/agent.module").then(module => module.AgentModule)
  },
  {
    path: "missions",
    data: {preload: false},
    loadChildren: ()=> import("./mission/mission.module").then(module => module.MissionModule)
  },
  {
    path: "rapport", data: {preload: false},
    loadChildren: ()=> import("./rapport/rapport.module").then(module => module.RapportModule)
  },
   {
    path: "demande",
    data: {preload: false},
    loadChildren: ()=> import("./demande/demande.module").then(module => module.DemandeModule)
  },
  {
    path: "contrats",
    data: {preload: false},
    component: ContratListComponent
    // loadChildren: ()=> import("./contrat/contrat.module").then(module => module.ContratModule)
  },
  {
    path: "dashboard",
    data: {preload: false},
    component: RhDashboardComponent
  },
  {
    path: "parametre",
    component: RhComponent,
    children: [
      {
        path: "",
        loadChildren: () => import("../parametre/parametre-routing.module").then(m => m.ParametreRoutingModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RhRoutingModule { }
