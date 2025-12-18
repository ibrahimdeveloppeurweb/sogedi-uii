import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CarteCarburantShowComponent } from './carte-carburant/carte-carburant-show/carte-carburant-show.component';
import { ConsommationComponent } from './consommation.component';
import { CarteCarburantListComponent } from './carte-carburant/carte-carburant-list/carte-carburant-list.component';
import { ApprovisionnementListComponent } from './approvisionnement/approvisionnement-list/approvisionnement-list.component';
import { TransfertCarteListComponent } from './transfert/transfert-carte-list/transfert-carte-list.component';
import { MissionApprovisionnementListComponent } from './approvisionnement/mission/mission-approvisionnement-list/mission-approvisionnement-list.component';
import { ApprovisionnementShowComponent } from './approvisionnement/approvisionnement-show/approvisionnement-show.component';
import { MissionApprovisionnementShowComponent } from './approvisionnement/mission/mission-approvisionnement-show/mission-approvisionnement-show.component';

/**
 * Routes du module de consommation
 */
const routes: Routes = [
  {
    path: '', 
    data: {preload: false},
    component: ConsommationComponent,
  },
  {
    path: 'carte-carburant',
    data: {preload: false, breadcrumb: 'Carte carburant'},
    component: CarteCarburantListComponent,
  },
  {
    path: 'approvisionnement',
    data: {preload: false, breadcrumb: 'Approvisionnement'},
    component: ApprovisionnementListComponent,
  },
  {
    path: 'approvisionnement-mission',
    data: {preload: false, breadcrumb: 'Approvisionnement mission'},
    component: MissionApprovisionnementListComponent,
  },
  // {
  //   path: "mission/show/:id", 
  //   data: {preload: false, breadcrumb: 'Détail approvisionnement mission'},
  //   component: MissionApprovisionnementShowComponent
  // },
  {
    path: 'transfert-carte',
    data: {preload: false, breadcrumb: 'Transfert carte à carte'},
    component: TransfertCarteListComponent,
  },
  {
    path: "carte-carburant/show/:id", 
    data: {preload: false, breadcrumb: 'Détail carte carburant'},
    component: CarteCarburantShowComponent
  },
  {
    path: "approvisionnement/show/:id", 
    data: {preload: false, breadcrumb: 'Détail approvisionnement'},
    component: ApprovisionnementShowComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsommationRoutingModule { }
