import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RapportComponent } from './rapport/rapport.component';

const routes: Routes = [
  { path: "mission", component: RapportComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RapportRoutingModule { }
