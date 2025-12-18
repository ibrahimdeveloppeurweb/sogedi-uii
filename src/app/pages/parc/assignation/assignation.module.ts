import { NgModule,NO_ERRORS_SCHEMA,
  CUSTOM_ELEMENTS_SCHEMA, } from '@angular/core';

import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { MissionListComponent } from '@pages/parc/assignation/mission/mission-list/mission-list.component';
import { AssignationRoutingModule } from './assignation-routing.module';
import { MissionAddComponent } from './mission/mission-add/mission-add.component';

@NgModule({
  declarations: [
    MissionListComponent,
    MissionAddComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    AssignationRoutingModule
],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class AssignationModule { }
