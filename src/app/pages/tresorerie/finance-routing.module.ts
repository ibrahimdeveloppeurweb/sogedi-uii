import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FinanceComponent } from '@pages/parametre/finance/finance.component';
import { JourneeShowComponent } from './journee/journee-show/journee-show.component';
import { TresorerieListComponent } from './tresorerie/tresorerie-list/tresorerie-list.component';
import { TresorerieShowComponent } from './tresorerie/tresorerie-show/tresorerie-show.component';

const routes: Routes = [
  // {path: "show/:id", component: TresorerieShowComponent},
  {path: "journe/show/:id", component: JourneeShowComponent},
  // {
  //   path: "tresorerie",
  //   loadChildren: ()=> import("./tresorerie/tresorerie.module").then(m => m.TresorerieModule)
  // },
  {path: "parametre", component: FinanceComponent},
  {
    path: "facture-paiement",
    loadChildren: ()=> import("./facture-paiement/facture-paiement.module").then(m => m.FacturePaiementModule)
  },
  { path: "tresoreries", component: TresorerieListComponent },
  { path: "tresoreries/show/:id", component: TresorerieShowComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FinanceRoutingModule{ }
