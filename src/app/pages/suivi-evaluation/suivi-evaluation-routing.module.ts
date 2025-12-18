import { NgModule } from '@angular/core';
import { EtatComponent } from './etat/etat.component';
import { Routes, RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ImpactSocialComponent } from './impact-social/impact-social.component';
import { SuiviPerformanceComponent } from './suivi-performance/suivi-performance.component';
import { FicheHebdomadaireComponent } from './fiche-hebdomadaire/fiche-hebdomadaire.component';
import { PerformanceMatricielleComponent } from './performance-matricielle/performance-matricielle.component';



const routes: Routes = [
  { path: "etat", component: EtatComponent},
  { path: "dashboard", component: DashboardComponent},
  { path: "impact", component: ImpactSocialComponent},
  { path: "fiche", component: FicheHebdomadaireComponent},
  { path: "performance", component: SuiviPerformanceComponent},
  { path: "matricielle", component: PerformanceMatricielleComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuiviEvaluationRoutingModule { }
