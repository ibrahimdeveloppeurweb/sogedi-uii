import { NgModule, NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsModule } from 'ngx-permissions';

// Modules
import { ConsommationRoutingModule } from './consommation-routing.module';
import { SharedModule } from '@shared/shared.module';

// Composant principal
import { ConsommationComponent } from './consommation.component';

// Composants de consommation
import { ConsommationAddComponent } from './consommation/consommation-add/consommation-add.component';
import { ConsommationListComponent } from './consommation/consommation-list/consommation-list.component';
import { ConsommationShowComponent } from './consommation/consommation-show/consommation-show.component';

// Composants de carte carburant
import { CarteCarburantAddComponent } from './carte-carburant/carte-carburant-add/carte-carburant-add.component';
import { CarteCarburantListComponent } from './carte-carburant/carte-carburant-list/carte-carburant-list.component';
import { CarteCarburantShowComponent } from './carte-carburant/carte-carburant-show/carte-carburant-show.component';

// Composants d'approvisionnement
import { ApprovisionnementAddComponent } from './approvisionnement/approvisionnement-add/approvisionnement-add.component';
import { ApprovisionnementListComponent } from './approvisionnement/approvisionnement-list/approvisionnement-list.component';
import { ApproCarteListComponent } from './approvisionnement/appro-carte-list/appro-carte-list.component';
import { ApprovisionnementShowComponent } from './approvisionnement/approvisionnement-show/approvisionnement-show.component';
import { MissionApprovisionnementListComponent } from './approvisionnement/mission/mission-approvisionnement-list/mission-approvisionnement-list.component';
import { ApprovisionnerMissionComponent } from './approvisionnement/mission/approvisionner-mission/approvisionner-mission.component';
import { MissionApprovisionnementShowComponent } from './approvisionnement/mission/mission-approvisionnement-show/mission-approvisionnement-show.component';

// Composants de transfert
import { TransfertCarteAddComponent } from './transfert/transfert-carte-add/transfert-carte-add.component';
import { TransfertCarteListComponent } from './transfert/transfert-carte-list/transfert-carte-list.component';
import { TransfertCarteShowComponent } from './transfert/transfert-carte-show/transfert-carte-show.component';

@NgModule({
  declarations: [
    // Composant principal
    ConsommationComponent,
    
    // Composants de consommation
    ConsommationAddComponent,
    ConsommationListComponent,
    ConsommationShowComponent,
    
    // Composants de carte carburant
    CarteCarburantAddComponent,
    CarteCarburantListComponent,
    CarteCarburantShowComponent,
    
    // Composants d'approvisionnement
    ApprovisionnementAddComponent,
    ApprovisionnementListComponent,
    ApproCarteListComponent,
    ApprovisionnementShowComponent,
    ApprovisionnerMissionComponent,
    MissionApprovisionnementListComponent,
    
    // Composants de transfert
    TransfertCarteAddComponent,
    TransfertCarteListComponent,
    TransfertCarteShowComponent
  ],
  imports: [
    // Modules Angular
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    
    // Modules de l'application
    ConsommationRoutingModule,
    SharedModule,
    
    // Modules externes
    NgbModalModule,
    NgxPermissionsModule.forRoot()
  ],
  exports: [
    ApprovisionnerMissionComponent,
    MissionApprovisionnementListComponent,
    TransfertCarteListComponent
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class ConsommationModule { }
