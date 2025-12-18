
import { CommonModule } from '@angular/common';
import { AbsenceComponent } from './absence/absence.component';
import { GestionRoutingModule } from './gestion-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA, LOCALE_ID, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { NgxPermissionsModule } from 'ngx-permissions';
import { DashboardComponent } from './mission/dashboard/dashboard.component';
import { DmcComponent } from './dmc/dmc.component';
import { ProjetModule } from '../projet/projet.module';
// import { ValidationComponent } from './validation/validation.component';
import { MemosComponent } from './memos/memos.component';
import { DemandeListComponent } from './demande-list/demande-list.component';
import { ContratComponent } from './contrat/contrat.component';
import { MissionComponent } from './mission/mission.component';
import { AttestationComponent } from './attestation/attestation.component';
import { CongeComponent } from './conge/conge.component';
import { ElaborationAddComponent } from './budget/elaboration/elaboration-add/elaboration-add.component';
import { ElaborationListComponent } from './budget/elaboration/elaboration-list/elaboration-list.component';
import { PlanningListComponent } from './budget/planning/planning-list/planning-list.component';
import { PlanningAddComponent } from './budget/planning/planning-add/planning-add.component';
import { MaintenanceComponent } from './maintenance/maintenance.component';
import { RecueilCompenent } from './besoin/recueil.component';
import { BesoinModule } from '@pages/besoin/besoin.module';

@NgModule({
  declarations: [
    AbsenceComponent,
    DashboardComponent,
    DmcComponent,
    MemosComponent,
    DemandeListComponent,
    ContratComponent,
    MissionComponent,
    CongeComponent,
    AttestationComponent,
    ElaborationAddComponent,
    ElaborationListComponent,
    PlanningListComponent,
    PlanningAddComponent,
    MaintenanceComponent,
    RecueilCompenent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ProjetModule,
    SharedModule,
    NgbModalModule,
    HttpClientModule,
    ReactiveFormsModule,
    GestionRoutingModule,
    BesoinModule,
    NgxPermissionsModule.forRoot(),
  ],
  exports: [
    DashboardComponent,
    DmcComponent,
    MemosComponent,
    DemandeListComponent
  ],
  providers: [{ provide: LOCALE_ID, useValue: "fr-FR" }],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ],
})
export class GestionModule { }
