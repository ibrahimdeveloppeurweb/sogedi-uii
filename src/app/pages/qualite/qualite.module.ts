import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { QualiteRoutingModule } from './qualite-routing.module';
import { NgxPermissionsModule } from 'ngx-permissions';
import { SharedModule } from '@shared/shared.module';
import { MissionRisqueComponent } from './mission-risque/mission-risque.component';

@NgModule({
  declarations: [
    MissionRisqueComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    QualiteRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgxPermissionsModule.forRoot(),
    RouterModule,
    SharedModule,
  ],
  // entryComponents: [
  //   MissionRisqueComponent
  // ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class QualiteModule { }
