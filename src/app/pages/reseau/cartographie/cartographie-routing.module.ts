import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CartographieListComponent } from './cartographie/cartographie-list/cartographie-list.component';
import { CartographieShowComponent } from './cartographie/cartographie-show/cartographie-show.component';
import { SurveillanceListComponent } from './surveillance/surveillance-list/surveillance-list.component';
import { SurveillanceShowComponent } from './surveillance/surveillance-show/surveillance-show.component';


const routes: Routes = [
  { path: "", component: CartographieListComponent },
  { path: "show/:id", component: CartographieShowComponent },
  { path: "surveillance", component: SurveillanceListComponent },
  { path: "surveillance/show/:id", component: SurveillanceShowComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CartographieRoutingModule { }
