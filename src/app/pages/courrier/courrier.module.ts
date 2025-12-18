import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CourrierRoutingModule } from './courrier-routing.module';
import { CourrierListComponent } from './courrier/courrier-list/courrier-list.component';
import { SharedModule } from '@shared/shared.module';
import { FactureModule } from '@pages/fournisseur/facture/facture.module';
// import { FournisseurModule } from '@pages/fournisseur/fournisseur.module';


@NgModule({
  declarations: [
    CourrierListComponent
  ],
  imports: [
    CommonModule,
    CourrierRoutingModule,
    SharedModule,
    FactureModule
    // FournisseurModule
  ],
  exports: [
    CourrierListComponent
  ]
})
export class CourrierModule { }
