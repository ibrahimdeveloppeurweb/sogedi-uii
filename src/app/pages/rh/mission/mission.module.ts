import { RhModule } from '../rh.module';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { MissionRoutingModule } from './mission-routing.module';
import { MissionAddComponent } from './mission-add/mission-add.component';
import { MissionShowComponent } from './mission-show/mission-show.component';
import { MissionListComponent } from './mission-list/mission-list.component';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { NoteFraisAddComponent } from './note-frais/note-frais-add/note-frais-add.component';
import { NoteFraisListComponent } from './note-frais/note-frais-list/note-frais-list.component';
import { NoteFraisCarburationComponent } from './note-frais/note-frais-carburation/note-frais-carburation.component';
import { NoteFraisPrimeComponent } from './note-frais-prime/note-frais-prime/note-frais-prime.component';
import { NoteFraisOptionsComponent } from './note-frais-options/note-frais-options/note-frais-options.component';
import { MissionRepportComponent } from './mission-repport/mission-repport.component';
import { MissionRapportComponent } from './mission-rapport/mission-rapport.component';
import { MissionValidationComponent } from './mission-validation/mission-validation.component';

@NgModule({
  declarations: [
    MissionListComponent,
    MissionAddComponent,
    MissionShowComponent,
    NoteFraisAddComponent,
    NoteFraisListComponent,
    NoteFraisCarburationComponent,
    NoteFraisPrimeComponent,
    NoteFraisOptionsComponent,
    MissionRepportComponent,
    MissionRapportComponent,
    MissionValidationComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RhModule,
    MissionRoutingModule,
  ],
  exports: [
    NoteFraisAddComponent,
    NoteFraisListComponent

    ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class MissionModule { }
