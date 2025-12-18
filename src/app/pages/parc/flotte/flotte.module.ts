import { NgModule,NO_ERRORS_SCHEMA,
  CUSTOM_ELEMENTS_SCHEMA, } from '@angular/core';

import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { FlotteRoutingModule } from './flotte-routing.module';
import { CourrierModule } from "../../courrier/courrier.module";
import { ParcAddComponent } from './parc/parc-add/parc-add.component';
import { ParcShowComponent } from './parc/parc-show/parc-show.component';
import { ParcListComponent } from './parc/parc-list/parc-list.component';
import { VehiculeAddComponent } from './vehicule/vehicule-add/vehicule-add.component';
import { ControleAddComponent } from './controle/controle-add/controle-add.component';
import { VehiculeListComponent } from './vehicule/vehicule-list/vehicule-list.component';
import { VehiculeShowComponent } from './vehicule/vehicule-show/vehicule-show.component';
import { ControleListComponent } from './controle/controle-list/controle-list.component';
import { ControleShowComponent } from './controle/controle-show/controle-show.component';

@NgModule({
  declarations: [
   ParcListComponent,
   ParcAddComponent,
   ParcShowComponent,  
   VehiculeAddComponent,
   VehiculeListComponent, 
   VehiculeShowComponent,
   ControleListComponent,
   ControleShowComponent,
   ControleAddComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    FlotteRoutingModule,
    CourrierModule
],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class FlotteModule { }
