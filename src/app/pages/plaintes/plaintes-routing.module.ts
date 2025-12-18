import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SettingsComponent } from './settings/settings.component';
import { PlaingantListComponent } from './plaingnant/plaingant-list/plaingant-list.component';


const routes: Routes = [
  { 
    path: 'settings', 
    component: SettingsComponent, 
    loadChildren: () => import('./settings/settings.module').then(m => m.SettingsModule), 
  },
  {
    path: 'plaignants',component: PlaingantListComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlaintesRoutingModule {}
