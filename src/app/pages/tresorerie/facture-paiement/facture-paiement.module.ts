import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FacturePaiementRoutingModule } from './facture-paiement-routing.module';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsModule } from 'ngx-permissions';
import { FacturePaiementComponent } from './facture-paiement.component';


@NgModule({
  declarations: [
    FacturePaiementComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    SharedModule,
    NgbModalModule,
    NgxPermissionsModule.forRoot(),
    FacturePaiementRoutingModule
  ]
})
export class FacturePaiementModule { }
