import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlerteZoneRoutingModule } from './alerte-zone-routing.module';
import { AlerteZoneDashboardComponent } from './alerte-zone-dashboard/alerte-zone-dashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';
import { HttpClientModule } from '@angular/common/http';
import { AlerteZoneAddComponent } from './alerte-zone-add/alerte-zone-add.component';
import { AlerteZoneListComponent } from './alerte-zone-list/alerte-zone-list.component';
import { AlerteZoneShowComponent } from './alerte-zone-show/alerte-zone-show.component';
import { GoogleMapsModule } from '@angular/google-maps';
import { AlerteZoneMapComponent } from './alerte-zone-map/alerte-zone-map.component';
import { AlerteZoneAssignAgentComponent } from './alerte-zone-assign-agent/alerte-zone-assign-agent.component';
import { RapportTraitementListComponent } from './rapport-traitement/rapport-traitement-list/rapport-traitement-list.component';
import { RapportTraitementAddComponent } from './rapport-traitement/rapport-traitement-add/rapport-traitement-add.component';
import { RapportTraitementShowComponent } from './rapport-traitement/rapport-traitement-show/rapport-traitement-show.component';


@NgModule({
  declarations: [
    AlerteZoneDashboardComponent,
    AlerteZoneAddComponent,
    AlerteZoneListComponent,
    AlerteZoneShowComponent,
    AlerteZoneMapComponent,
    AlerteZoneAssignAgentComponent,
    RapportTraitementListComponent,
    RapportTraitementAddComponent,
    RapportTraitementShowComponent,
    
  ],
  imports: [
    CommonModule,
    AlerteZoneRoutingModule,
    FormsModule,
    SharedModule,
    HttpClientModule,
    ReactiveFormsModule,
    GoogleMapsModule,
  ]
})
export class AlerteZoneModule { }
