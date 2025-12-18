import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BacListComponent } from './barque/bac-list/bac-list.component';
import { BacShowComponent } from './barque/bac-show/bac-show.component';
import { TrafficListComponent } from './traffic/traffic-list/traffic-list.component';
import { TrafficShowComponent } from './traffic/traffic-show/traffic-show.component';


const routes: Routes = [
  { path: "", component: TrafficListComponent },
  { path: "show/:id", component: TrafficShowComponent },
  { path: "barque", component: BacListComponent },
  { path: "barque/show/:id", component: BacShowComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionRoutingModule { }
