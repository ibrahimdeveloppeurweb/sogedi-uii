import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RessourceListComponent } from './ressource/ressource-list/ressource-list.component';
import { RessourceShowComponent } from './ressource/ressource-show/ressource-show.component';

const routes: Routes = [
  {
    path: 'ressources',component: RessourceListComponent, 
  },
  {
    path: 'ressources/show/:id',component: RessourceShowComponent, 
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RessourceRoutingModule { }
