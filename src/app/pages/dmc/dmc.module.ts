import {
  NgModule,
  NO_ERRORS_SCHEMA,
  CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { DmcRoutingModule } from './dmc-routing.module';
import { SharedModule } from '@shared/shared.module';
import { MarcheListComponent } from './marche/marche-list/marche-list.component';
import { NgxPermissionsModule } from 'ngx-permissions';
import { ParametreModule } from '../parametre/parametre.module';
import {
  DxGanttModule,
  DxPopupModule,
  DxButtonModule,
  DxTemplateModule,
  DxSelectBoxModule,
  DxTextAreaModule,
  DxDateBoxModule,
  DxFormModule,
  DxLoadPanelModule,
  DxCheckBoxModule,
  DxNumberBoxModule,
  DxSortableModule,
  DxChartModule,
  DxTreeListModule,
  DxBarGaugeModule,
  DxDataGridModule,
  DxSchedulerModule
} from 'devextreme-angular';
import {MarcheAddComponent} from "@pages/dmc/marche/marche-add/marche-add.component";
import {MarcheShowComponent} from "@pages/dmc/marche/marche-show/marche-show.component";
import {MarcheContratAddComponent} from "@pages/dmc/marche/contrat/contrat-add/contrat-add.component";
import {ContratListComponent} from "@pages/dmc/marche/contrat/contrat-list/contrat-list.component";
import {ContratShowComponent} from "@pages/dmc/marche/contrat/contrat-show/contrat-show.component";
import {LotListComponent} from "@pages/dmc/marche/lot/lot-list/lot-list.component";
import {LotShowComponent} from "@pages/dmc/marche/lot/lot-show/lot-show.component";
import {DqListComponent} from "@pages/dmc/marche/lot/dq-list/dq-list.component";
import {DqAddComponent} from "@pages/dmc/marche/lot/dq-add/dq-add.component";
import {DqShowComponent} from "@pages/dmc/marche/lot/dq-show/dq-show.component";
import {BpuComponent} from "@pages/dmc/marche/lot/bpu/bpu.component";
import {DqComponent} from "@pages/dmc/marche/lot/dq/dq.component";
import {DqeComponent} from "@pages/dmc/marche/lot/dqe/dqe.component";
import {ImportDqComponent} from "@pages/dmc/marche/lot/dq-show/import-dq/import-dq.component";
import {PlanningListComponent} from "@pages/dmc/marche/lot/planning-list/planning-list.component";
import {PlanningComponent} from "@pages/dmc/marche/lot/planning/planning.component";
import {ImportPlanningComponent} from "@pages/dmc/marche/lot/planning-list/import-planning/import-planning.component";
import {OsListComponent} from "@pages/dmc/marche/contrat/os/os-list/os-list.component";
import {OsAddComponent} from "@pages/dmc/marche/contrat/os/os-add/os-add.component";
import { DmcdashboardComponent } from './dmcdashboard/dmcdashboard.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import {ParametreDmcComponent} from "@pages/dmc/parametre/parametre-dmc.component";
import {TypeOsAddComponent} from "@pages/dmc/marche/type-os/type-os-add/type-os-add.component";
import {TypeOsListComponent} from "@pages/dmc/marche/type-os/type-os-list/type-os-list.component";
import {ModeleDqListComponent} from "@pages/dmc/parametre-dq/modele-dq/modele-dq-list/modele-dq-list.component";
import {ModeleDqAddComponent} from "@pages/dmc/parametre-dq/modele-dq/modele-dq-add/modele-dq-add.component";
import {ModeleDqShowComponent} from "@pages/dmc/parametre-dq/modele-dq/modele-dq-show/modele-dq-show.component";
import {
  RessourceDqListComponent
} from "@pages/dmc/parametre-dq/ressource-dq/ressource-dq-list/ressource-dq-list.component";
import {
  RessourceDqAddComponent
} from "@pages/dmc/parametre-dq/ressource-dq/ressource-dq-add/ressource-dq-add.component";
import {RabaisAddComponent} from "@pages/dmc/marche/lot/dq-show/rabais/rabais-add/rabais-add.component";
import {RabaisListComponent} from "@pages/dmc/marche/lot/dq-show/rabais/rabais-list/rabais-list.component";
import {MarchePlanningComponent} from "@pages/dmc/marche/marche-planning/marche-planning.component";
import {MarcheRisqueListComponent} from "@pages/dmc/marche/marche-risque-list/marche-risque-list.component";
import {MarcheRisqueShowComponent} from "@pages/dmc/marche/marche-risque-show/marche-risque-show.component";

@NgModule({
  declarations: [
    MarcheListComponent,
    MarcheAddComponent,
    MarcheShowComponent,
    ContratListComponent,
    MarcheContratAddComponent,
    ContratShowComponent,
    LotListComponent,
    LotShowComponent,
    DqListComponent,
    DqAddComponent,
    DqShowComponent,
    BpuComponent,
    DqComponent,
    DqeComponent,
    ImportDqComponent,
    PlanningListComponent,
    PlanningComponent,
    ImportPlanningComponent,
    OsListComponent,
    OsAddComponent,
    DmcdashboardComponent,
    ParametreDmcComponent,
    TypeOsAddComponent,
    TypeOsListComponent,
    ModeleDqListComponent,
    ModeleDqAddComponent,
    ModeleDqShowComponent,
    RessourceDqListComponent,
    RessourceDqAddComponent,
    RabaisAddComponent,
    RabaisListComponent,
    MarchePlanningComponent,
    MarcheRisqueListComponent,
    MarcheRisqueShowComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    SharedModule,
    NgSelectModule,
    ParametreModule,
    DmcRoutingModule,
    NgxPermissionsModule.forRoot(),
    ReactiveFormsModule,
    DxGanttModule,
    DxPopupModule,
    DxButtonModule,
    DxTemplateModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxFormModule,
    DxLoadPanelModule,
    DxCheckBoxModule,
    DxNumberBoxModule,
    DxSortableModule,
    DxChartModule,
    DxTreeListModule,
    DxBarGaugeModule,
    DxDataGridModule,
    DxSchedulerModule,
    NgApexchartsModule
  ],
  exports: [
    MarcheListComponent,
    DmcdashboardComponent
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class DmcModule { }
