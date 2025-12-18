import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MaintenanceComponent } from './maintenance.component';
import { ReparationListComponent } from './reparation/reparation-list/reparation-list.component';
import { ReparationShowComponent } from './reparation/reparation-show/reparation-show.component';


const routes: Routes = [
  {
    path:'', component: MaintenanceComponent
  },
  {path:'reparation', component:ReparationListComponent},
  {path:'reparations/show/:id', component:ReparationShowComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MaintenanceRoutingModule { }
