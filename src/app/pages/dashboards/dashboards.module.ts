import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { DashboardsRoutingModule } from './dashboards-routing.module';
import {DrhComponent} from "@pages/dashboards/dash-validation/drh/drh.component";
import { DashDgComponent } from './dash-dg/dash-dg/dash-dg.component';
import { RhModule } from '@pages/rh/rh.module';
import { ParcModule } from '@pages/parc/parc.module';
import { DmcModule } from '@pages/dmc/dmc.module';
import { DashbaordMissionComponent } from './dash-dg/dashbaord-mission/dashbaord-mission.component';
import { DashbaordProjetComponent } from './dash-dg/dashbaord-projet/dashbaord-projet.component';
import { DashDirecteurComponent } from './dash-directeur/dash-directeur.component';
import { RhGestionComponent } from './dash-gestion/rh-gestion/rh-gestion.component';
import { MissionGestionComponent } from './dash-gestion/mission-gestion/mission-gestion.component';
import { DashGestionComponent } from './dash-gestion/dash-gestion.component';
import { DashChefProjetComponent } from './dash-chef-projet/dash-chef-projet.component';
import { DashImpactSocialComponent } from './dash-chef-projet/dash-impact-social/dash-impact-social.component';
import { DashGeneralComponent } from './dash-chef-projet/dash-general/dash-general.component';
import { ChefDashRhComponent } from './dash-chef-departement/chef-dash-rh/chef-dash-rh.component';
import { ChefDashMissionComponent } from './dash-chef-departement/chef-dash-mission/chef-dash-mission.component';
import { DashChefDepartementComponent } from './dash-chef-departement/dash-chef-departement.component';
import { ProjetDirecteurComponent } from './dash-directeur/projet-directeur/projet-directeur.component';
@NgModule({
  declarations: [
    IndexComponent,
    DrhComponent,
    DashDgComponent,
    DashbaordMissionComponent,
    DashbaordProjetComponent,
    DashDirecteurComponent,
    DashGestionComponent,
    MissionGestionComponent,
    RhGestionComponent,
    DashChefProjetComponent,
    DashImpactSocialComponent,
    DashGeneralComponent,
    ChefDashMissionComponent,
    ChefDashRhComponent,
    DashChefDepartementComponent,
    ProjetDirecteurComponent

  ],
  imports: [
    CommonModule,
    DashboardsRoutingModule,
    RhModule,
    ParcModule,
    DmcModule,
    SharedModule
  ]
})
export class DashboardsModule { }
