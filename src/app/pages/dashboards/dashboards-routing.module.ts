import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Component
import { IndexComponent } from './index/index.component';
import {DrhComponent} from "@pages/dashboards/dash-validation/drh/drh.component";
import { DashDgComponent } from './dash-dg/dash-dg/dash-dg.component';
import { DashDirecteurComponent } from './dash-directeur/dash-directeur.component';
import { DashGestionComponent } from './dash-gestion/dash-gestion.component';
import { DashChefProjetComponent } from './dash-chef-projet/dash-chef-projet.component';
import { DashChefDepartementComponent } from './dash-chef-departement/dash-chef-departement.component';

const routes: Routes = [
  {
    path: "",
    component: IndexComponent
  },
  { path: "direction", data: {preload: false}, component: DashDgComponent },
  { path: "directeur", data: {preload: false}, component: DashDirecteurComponent },
  { path: "validation/drh", data: {preload: false}, component: DrhComponent },
  { path: "toutagent", data: {preload: false}, component: DashGestionComponent },
  { path: "chef-projet", data: {preload: false}, component: DashChefProjetComponent },
  { path: "departement", data: {preload: false}, component: DashChefDepartementComponent },

  

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardsRoutingModule { }
