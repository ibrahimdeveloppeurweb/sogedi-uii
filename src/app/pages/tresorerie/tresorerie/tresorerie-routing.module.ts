import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TresorerieListComponent } from './tresorerie-list/tresorerie-list.component';
import { TresorerieShowComponent } from './tresorerie-show/tresorerie-show.component';

const routes: Routes = [
  // { path: '',component: Tresorerie},
  { path: "tresoreries", component: TresorerieListComponent },
  { path: "tresoreries/show/:id", component: TresorerieShowComponent },
  // { path: "assurance/show/:id", component: AssuranceShowComponent },
  // { path: "assurances", component: AssuranceListComponent },
  // { path: "vidanges", component: VidangeListComponent },
  // { path: "visites", component: VisiteListComponent },
  // { path: "stationnements", component: StationnementListComponent },
  // { path: "patentes", component: PatenteListComponent },
  // { path: "contraventions", component: ContraventionListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TresorerieRoutingModule { }
