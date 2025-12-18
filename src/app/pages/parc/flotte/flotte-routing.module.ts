import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ParcListComponent } from './parc/parc-list/parc-list.component';
import { ControleListComponent } from './controle/controle-list/controle-list.component';
import { ParcShowComponent } from './parc/parc-show/parc-show.component';
import { VehiculeListComponent } from './vehicule/vehicule-list/vehicule-list.component';
import { VehiculeShowComponent } from './vehicule/vehicule-show/vehicule-show.component';

const routes: Routes = [
  {path:'parc', component:ParcListComponent},
  {path:'parcs/show/:id', component:ParcShowComponent},
  {path:'vehicule', component:VehiculeListComponent},
  {path:'vehicule/show/:id', component:VehiculeShowComponent},
  {path:'controle', component:ControleListComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FlotteRoutingModule { }
