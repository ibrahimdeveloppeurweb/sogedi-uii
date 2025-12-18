import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlerteZoneMapComponent } from './alerte-zone-map/alerte-zone-map.component';
import { AlerteZoneDashboardComponent } from './alerte-zone-dashboard/alerte-zone-dashboard.component';
import { AlerteZoneListComponent } from './alerte-zone-list/alerte-zone-list.component';
import { AlerteZoneShowComponent } from './alerte-zone-show/alerte-zone-show.component';
import { RapportTraitementShowComponent } from './rapport-traitement/rapport-traitement-show/rapport-traitement-show.component';
import { SettingsComponent } from './settings/settings/settings.component';

const routes: Routes = [
  { path: "map", component: AlerteZoneMapComponent },
  { path: "", component: AlerteZoneDashboardComponent },
  { path: "alertes", component: AlerteZoneListComponent },
  { path: "alertes/show/:id", component: AlerteZoneShowComponent },
  { path: "alertes/rapport/:id", component: RapportTraitementShowComponent },
  { path: "settings", component: SettingsComponent, loadChildren: () => import('./settings/settings.module').then(m => m.SettingsModule) },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AlerteZoneRoutingModule { }
