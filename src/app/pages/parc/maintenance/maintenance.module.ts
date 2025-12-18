import {  NgModule, NO_ERRORS_SCHEMA,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MaintenanceRoutingModule } from './maintenance-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaintenanceComponent } from './maintenance.component';
import { ReparationAddComponent } from './reparation/reparation-add/reparation-add.component';
import { ReparationListComponent } from './reparation/reparation-list/reparation-list.component';
import { ReparationShowComponent } from './reparation/reparation-show/reparation-show.component';
import { SharedModule } from '@shared/shared.module';
import { CommonModule } from '@angular/common';
import { DevisAddComponent } from './devis/devis-add/devis-add.component';
import { RapportAddComponent } from './rapport/rapport-add/rapport-add.component';
import { DevisShowComponent } from './devis/devis-show/devis-show.component';


@NgModule({
  declarations: [
    MaintenanceComponent,
    ReparationAddComponent,
    ReparationShowComponent,
    ReparationListComponent,
    RapportAddComponent,
    DevisAddComponent,
    DevisShowComponent
  ],
  imports: [
    CommonModule,
    MaintenanceRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ],
//   entryComponents: [
//   ReparationAddComponent,
//   ReparationShowComponent,
//   // RapportAddComponent,
//   // DevisAddComponent
// ]
})
export class MaintenanceModule { }
