import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AnneeListComponent } from "./rh/annee/annee-list/annee-list.component";

const routes: Routes = [
  // { path: "",
  //    component: AnneeListComponent 
  // }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ParametreRoutingModule {}
