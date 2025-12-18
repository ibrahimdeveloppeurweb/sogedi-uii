import {
  CUSTOM_ELEMENTS_SCHEMA,
  NgModule,
  NO_ERRORS_SCHEMA
} from "@angular/core";
import { CommonModule } from "@angular/common";

import { RouterModule } from "@angular/router";
import { SharedModule } from "@shared/shared.module";
import { FinanceRoutingModule } from "./finance-routing.module";
import { TresorerieAddComponent } from "./tresorerie/tresorerie-add/tresorerie-add.component";
import { TresorerieListComponent } from "./tresorerie/tresorerie-list/tresorerie-list.component";
import { TresorerieShowComponent } from "./tresorerie/tresorerie-show/tresorerie-show.component";
import { JourneeAddComponent } from './journee/journee-add/journee-add.component';
import { JourneeListComponent } from './journee/journee-list/journee-list.component';
import { JourneeShowComponent } from './journee/journee-show/journee-show.component';
import { DatePipe } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { FinanceComponent } from "@pages/parametre/finance/finance.component";
import { PlanComptableComponent } from "@pages/parametre/finance/plan-comptable/plan-comptable.component";
import { CompteComponent } from "@pages/parametre/finance/compte/compte.component";
import { ClasseAddComponent } from "@pages/parametre/finance/classe/classe-add/classe-add.component";
import { ClasseListComponent } from "@pages/parametre/finance/classe/classe-list/classe-list.component";
import { ClasseShowComponent } from "@pages/parametre/finance/classe/classe-show/classe-show.component";
import { CompteAuxilliaireAddComponent } from "@pages/parametre/finance/compte/compte-auxilliaire/compte-auxilliaire-add/compte-auxilliaire-add.component";
import { EditPlanComptableComponent } from "@pages/parametre/finance/plan-comptable/edit-plan-comptable/edit-plan-comptable.component";
import { SousCompteAddComponent } from "@pages/parametre/finance/compte/sous-compte/sous-compte-add/sous-compte-add.component";
import { ApprovisionnementAddComponent } from "./approvisionnement/approvisionnement-add/approvisionnement-add.component";
import { MissionPaiementListComponent } from "./mission-paiement/mission-paiement-list/mission-paiement-list.component";
import { PaiementMissionAddComponent } from "./paiement-mission/paiement-mission-add/paiement-mission-add.component";
import { PaiementMissionListComponent } from "./paiement-mission/paiement-mission-list/paiement-mission-list.component";
import { PaiementMissionShowComponent } from "./paiement-mission/paiement-mission-show/paiement-mission-show.component";
import { ApprovisionnementListComponent } from "./approvisionnement/approvisionnement-list/approvisionnement-list.component";

@NgModule({
  declarations: [
    PlanComptableComponent,
    FinanceComponent,
    CompteComponent,
    ClasseAddComponent,
    ClasseListComponent,
    ClasseShowComponent,
    CompteAuxilliaireAddComponent,
    EditPlanComptableComponent,
    SousCompteAddComponent,

    TresorerieListComponent,
    TresorerieShowComponent,
    TresorerieAddComponent,
  //   PaiementAddComponent,
  //   PaiementListComponent,
  //   PaiementShowComponent,
  //   PaiementItemComponent,
    PaiementMissionListComponent,
    PaiementMissionAddComponent,
    PaiementMissionShowComponent,
  //   PaiementCarburantShowComponent,
  //   PaiementCarburantListComponent,
  //   PaiementCarburantAddComponent,
    ApprovisionnementListComponent,
    ApprovisionnementAddComponent,
  //   ApprovisionnementShowComponent,
    MissionPaiementListComponent,
    JourneeAddComponent,
    JourneeListComponent,
    JourneeShowComponent,
  ],
  imports: [
    FormsModule,
    CommonModule,
    RouterModule,
    SharedModule,
    // PopoverModule,
    // NgbModalModule,
    FinanceRoutingModule,
    // NgxPermissionsModule.forRoot(),
  ],
  exports: [
    // PaiementListComponent,
    // JourneeListComponent,
    // PaiementMissionListComponent,
    // PaiementCarburantListComponent,
    // ApprovisionnementListComponent,
    MissionPaiementListComponent,
    // ApprovisionnementListComponent,
  ],
  // providers: [DatePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class FinanceModule { }
