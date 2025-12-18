import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { BudgetRoutingModule } from './budget-routing.module';
import { NgxPermissionsModule } from 'ngx-permissions';
// import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
// import {
//   TabsModule,
//   TooltipModule,
//   BsDropdownModule,
//   BsDatepickerModule,
// } from 'ngx-bootstrap';

// import { ArchwizardModule } from 'angular-archwizard';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
// import { CalendarModule, DateAdapter } from 'angular-calendar';
// import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
// import { BudgetComponent } from './budget.component';
// import { OutilDataGridComponent } from '@appRoot/outils/outil-data-grid/outil-data-grid.component';
// import { OutilsModule } from '@appRoot/outils/outils.module';
// import { BudgetListComponent } from './budget/budget-list/budget-list.component';
import { BudgetShowComponent } from './budget/budget-show/budget-show.component';
// import { BudgetAddComponent } from './budget/budget-add/budget-add.component';
// import { PlanningBudgetAddComponent } from './planning/planning-budget-add/planning-budget-add.component';
import { PlanningBudgetListComponent } from './planning/planning-budget-list/planning-budget-list.component';
// import { ElaborationListComponent } from './elaboration/elaboration-list/elaboration-list.component';
// import { ElaborationAddComponent } from './elaboration/elaboration-add/elaboration-add.component';
import { LigneBudgetaireListComponent } from './ligne-budgetaire/ligne-budgetaire-list/ligne-budgetaire-list.component';
import { LigneBudgetaireShowComponent } from './ligne-budgetaire/ligne-budgetaire-show/ligne-budgetaire-show.component';
import { BudgetConsultComponent } from './budget-consult/budget-consult.component';
import { LigneBudgetaireAddComponent } from './ligne-budgetaire/ligne-budgetaire-add/ligne-budgetaire-add.component';
import { PrevisionShowComponent } from './previsions/prevision-show/prevision-show.component';
import { PrevisionAddComponent } from './previsions/prevision-add/prevision-add.component';
import { PrevisionListComponent } from './previsions/prevision-list/prevision-list.component';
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
  DxFileManagerModule,
} from 'devextreme-angular';
import { BudgetComponent } from '@pages/parametre/budget/budget.component';
import { TypeAddComponent } from '@pages/parametre/budget/type/type-add/type-add.component';
import { TypeListComponent } from '@pages/parametre/budget/type/type-list/type-list.component';
import { TypeShowComponent } from '@pages/parametre/budget/type/type-show/type-show.component';
import { BudgetListComponent } from '@pages/budget/budget/budget-list/budget-list.component';
import { BudgetAddComponent } from '@pages/budget/budget/budget-add/budget-add.component';
import { provideNgxMask } from 'ngx-mask';
import { ExerciceAddComponent } from './exercice-budgetaire/exercice-add/exercice-add.component';
import { ExerciceListComponent } from './exercice-budgetaire/exercice-list/exercice-list.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { BudgetDashComponent } from './budget-dash/dash-budget.component';



@NgModule({
  declarations: [
    // LigneAddComponent,
    // LigneListComponent,
    // LigneShowComponent,
    ExerciceAddComponent,
    ExerciceListComponent,
    TypeAddComponent,
    TypeListComponent,
    TypeShowComponent,
    BudgetListComponent,
    BudgetShowComponent,
    BudgetAddComponent,
    // PlanningBudgetAddComponent,
    PlanningBudgetListComponent,
    // ElaborationListComponent,
    // ElaborationAddComponent,
    LigneBudgetaireListComponent,
    LigneBudgetaireShowComponent,
    BudgetConsultComponent,
    LigneBudgetaireAddComponent,
    PrevisionAddComponent,
    PrevisionShowComponent,
    PrevisionListComponent,
    BudgetComponent,   
    BudgetDashComponent 
  ],
  imports: [
    CommonModule,
    SharedModule,    
    BudgetRoutingModule,
    // TabsModule,    
    // TooltipModule,
    // NgbModalModule,
    // OutilsModule,
    // HttpClientModule,
    // BsDropdownModule,
    // FontAwesomeModule,
    ReactiveFormsModule,
    // ArchwizardModule,
    // BsDatepickerModule.forRoot(),
    NgApexchartsModule,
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
    DxFileManagerModule,
    NgxPermissionsModule.forRoot()
  ],
  exports: [
    // BudgetListComponent
  ],
  // schemas: [
  //   CUSTOM_ELEMENTS_SCHEMA,
  //   NO_ERRORS_SCHEMA
  // ],
  providers: [
      provideNgxMask(),
    ]
})
export class BudgetModule { }
