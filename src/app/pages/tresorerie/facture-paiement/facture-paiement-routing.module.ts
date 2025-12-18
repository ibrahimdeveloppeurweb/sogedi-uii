import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FacturePaiementComponent } from './facture-paiement.component';

const routes: Routes = [
  {path: "", component: FacturePaiementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FacturePaiementRoutingModule { }
