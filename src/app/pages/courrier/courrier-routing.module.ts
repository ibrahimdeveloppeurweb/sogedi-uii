import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CourrierListComponent } from './courrier/courrier-list/courrier-list.component';


const routes: Routes = [
  {path: "courrier", component: CourrierListComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CourrierRoutingModule { }
