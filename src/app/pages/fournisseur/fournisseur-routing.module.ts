import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
// import { DashTiersComponent } from '@dashboard/dash-tiers/dash-tiers.component';
// import { FournisseurComponent } from '../parametre/fournisseur/fournisseur.component';
// import { BailleurShowComponent } from './bailleur/bailleur-show/bailleur-show.component';
import { FournisseurListComponent } from './fournisseur/fournisseur-list/fournisseur-list.component';
import { FournisseurAddComponent } from './fournisseur/fournisseur-add/fournisseur-add.component';
import { FournisseurShowComponent } from './fournisseur/fournisseur-show/fournisseur-show.component';
import { DemandeGanttComponent } from './demande/demande-gantt/demande-gantt.component';
// import { TiersShowComponent } from './tiers/tiers-show/tiers-show.component';
// import { OutilGanttComponent } from '@appRoot/outils/outil-gantt/outil-gantt.component';
// import { FournisseurModComponent } from './fournisseur/fournisseur-mod/fournisseur-mod.component';
// import { DxGnattFactureComponent } from '@core/theme/shared/components/dx-gantt-facture/dx-gantt-facture.component';


const routes: Routes = [
  {path: "liste", component: FournisseurListComponent},
  { path: 'add/:id', component: FournisseurAddComponent },
  {path: "show/FONCTIONNEMENT/:id", component: FournisseurShowComponent},
  // {path: "mod", component: FournisseurModComponent},
  // {path: "show/MOD/:id", component: TiersShowComponent},
  // {path: "parametre", component:  FournisseurComponent},
  // {path: "parametre", component:  UploadsComponent},
  // {path: "fournisseur", component: DashTiersComponent},
  // {path: "bailleurs/show/:id", component: BailleurShowComponent},
  // {path: "facture/show/:id", component: DxGnattFactureComponent},
  // { path: 'demande/prix/:uuid/DEMANDE/LIST', component: DemandeGanttComponent }
  { path: "demande/gantt/:id/:type/:origin", component: DemandeGanttComponent }
  // { path: "demande/gantt/:uuid/:type/:mode", component: DemandeGanttComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FournisseurRoutingModule { }
