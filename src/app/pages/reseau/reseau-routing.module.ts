import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  {
    path: "cartographie", data: {preload: false},
    loadChildren: ()=> import("./cartographie/cartographie-routing.module").then(module => module.CartographieRoutingModule)
  },
  {
    path: "gestion", data: {preload: false},
    loadChildren: ()=> import("./gestion/gestion-routing.module").then(module => module.GestionRoutingModule)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReseauRoutingModule { }
