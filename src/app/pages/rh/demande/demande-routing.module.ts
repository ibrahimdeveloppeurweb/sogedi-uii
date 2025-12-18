import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CongesListComponent } from './conges/conges-list/conges-list.component';
import { CongesShowComponent } from './conges/conges-show/conges-show.component';
import { AbsenceListComponent } from './absence/absence-list/absence-list.component';
import { AbsenceShowComponent } from './absence/absence-show/absence-show.component';
import { AttestationListComponent } from './attestation/attestation-list/attestation-list.component';
import { AttestationShowComponent } from './attestation/attestation-show/attestation-show.component';

const routes: Routes = [
  // Absences
  { path: "absences", component: AbsenceListComponent },
  { path: "absence/show/:id", component: AbsenceShowComponent },

  //Attestation
  { path: "attestations", component: AttestationListComponent },
  { path: "attestations/show/:id", component: AttestationShowComponent },
  
  //Conges
  { path: "conges", component: CongesListComponent },
  { path: ":type/show/:id", component: CongesShowComponent },


   
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DemandeRoutingModule { }
