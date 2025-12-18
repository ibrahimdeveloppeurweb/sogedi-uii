import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MissionRisqueComponent } from './mission-risque/mission-risque.component';

const routes: Routes = [
  { path: "mission-risque", component: MissionRisqueComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QualiteRoutingModule { }
