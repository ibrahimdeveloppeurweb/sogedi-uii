import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import lottie from 'lottie-web';
import { defineElement } from "@lordicon/element";
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

import { AbsenceAddComponent } from './absence/absence-add/absence-add.component';
import { AbsenceListComponent } from './absence/absence-list/absence-list.component';
import { AbsenceShowComponent } from './absence/absence-show/absence-show.component';
import { SharedModule } from '@shared/shared.module';
import { CongesAddComponent } from './conges/conges-add/conges-add.component';
import { CongesListComponent } from './conges/conges-list/conges-list.component';
import { CongesShowComponent } from './conges/conges-show/conges-show.component';
import { DemandeRoutingModule } from './demande-routing.module';
import { AttestationAddComponent } from './attestation/attestation-add/attestation-add.component';
import { AttestationListComponent } from './attestation/attestation-list/attestation-list.component';
import { AttestationShowComponent } from './attestation/attestation-show/attestation-show.component';
import { CongesValidateComponent } from './conges/conges-validate/conges-validate.component';


@NgModule({
  declarations: [
    AbsenceAddComponent,
    AbsenceListComponent,
    AbsenceShowComponent,
    CongesAddComponent,
    CongesListComponent,
    CongesShowComponent,
    AttestationAddComponent,
    AttestationListComponent,
    AttestationShowComponent,
    CongesValidateComponent   
  ],
  imports: [
    CommonModule,
    SharedModule,
    DemandeRoutingModule,
    BsDatepickerModule
  ]
})
export class DemandeModule {
  constructor() {
    defineElement(lottie.loadAnimation);
  }
}
