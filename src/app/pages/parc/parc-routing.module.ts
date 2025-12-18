// Import des modules nécessaires
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ParcAutoComponent } from '@pages/parametre/parc-auto/parc-auto.component';
import { ParcDashboardComponent } from './parc-dashboard/parc-dashboard.component';

const routes: Routes = [
  {
    path: "flotte",
    loadChildren: () => import("./flotte/flotte.module").then(m => m.FlotteModule)
  },
  {
    path: "dashboard",
    data: {preload: false},
    component: ParcDashboardComponent
  },
  {
    path: "parametre",
    component: ParcAutoComponent
  },
  {
    path: "administration", data: { preload: false },
    loadChildren: () => import('./administration/administration.module').then(module => module.AdministrationModule)
  },
  {
    path: "assignation", data: {preload: false},
    loadChildren: () => import('./assignation/assignation.module').then(module => module.AssignationModule)
  },
  {
    path: "maintenance", data: {preload: false},
   loadChildren: () => import('./maintenance/maintenance.module').then(module => module.MaintenanceModule)
  },
  {
    path: "consommation", data: {preload: false},
   loadChildren: () => import('./consommation/consommation.module').then(module => module.ConsommationModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ParcRoutingModule { }
