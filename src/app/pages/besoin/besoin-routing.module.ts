import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BesoinComponent } from './besoin.component';
import { BesoinShowComponent } from './besoin/besoin-show/besoin-show.component';
import { StockShowComponent } from './stock/stock-show/stock-show.component';
import { StockListComponent } from './stock/stock-list/stock-list.component';
import { EntrepotListComponent } from './entrepot/entrepot-list/entrepot-list.component';
import { EntrepotShowComponent } from './entrepot/entrepot-show/entrepot-show.component';


const routes: Routes = [
  {path: "", component: BesoinComponent},
  {path: "entrepot", component: EntrepotListComponent},
  {path: "entrepot/show/:id", component: EntrepotShowComponent},
  {path: "show/:id", component: BesoinShowComponent},
  // {path: "parametre",component: EngagementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BesoinRoutingModule { }
