import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';
import { PopoverModule } from 'ngx-bootstrap';
import { EtatComponent } from './etat/etat.component';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from '@appRoot/theme/shared/shared.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ImpactSocialComponent } from './impact-social/impact-social.component';
import { SuiviEvaluationRoutingModule } from './suivi-evaluation-routing.module';
import { SuiviPerformanceComponent } from './suivi-performance/suivi-performance.component';
import { FicheHebdomadaireComponent } from './fiche-hebdomadaire/fiche-hebdomadaire.component';
import { PerformanceMatricielleComponent } from './performance-matricielle/performance-matricielle.component';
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
  DxFileManagerModule
} from 'devextreme-angular';


@NgModule({
  declarations: [
    EtatComponent,
    DashboardComponent,
    ImpactSocialComponent,  
    SuiviPerformanceComponent,
    FicheHebdomadaireComponent, 
    PerformanceMatricielleComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    SharedModule,
    PopoverModule,
    NgbPaginationModule,
    SuiviEvaluationRoutingModule,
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
    DxFileManagerModule
  ],
  exports: [PerformanceMatricielleComponent]
})
export class SuiviEvaluationModule { }
