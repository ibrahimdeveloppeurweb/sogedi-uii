import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MarcheListComponent } from './marche/marche-list/marche-list.component';
import {MarcheShowComponent} from "@pages/dmc/marche/marche-show/marche-show.component";
import {ContratListComponent} from "@pages/dmc/marche/contrat/contrat-list/contrat-list.component";
import {ContratShowComponent} from "@pages/dmc/marche/contrat/contrat-show/contrat-show.component";
import {LotListComponent} from "@pages/dmc/marche/lot/lot-list/lot-list.component";
import {LotShowComponent} from "@pages/dmc/marche/lot/lot-show/lot-show.component";
import {DqShowComponent} from "@pages/dmc/marche/lot/dq-show/dq-show.component";
import {DqComponent} from "@pages/dmc/marche/lot/dq/dq.component";
import {BpuComponent} from "@pages/dmc/marche/lot/bpu/bpu.component";
import {DqeComponent} from "@pages/dmc/marche/lot/dqe/dqe.component";
import {PlanningComponent} from "@pages/dmc/marche/lot/planning/planning.component";
import { DmcdashboardComponent } from './dmcdashboard/dmcdashboard.component';
import {ParametreDmcComponent} from "@pages/dmc/parametre/parametre-dmc.component";
import {MarchePlanningComponent} from "@pages/dmc/marche/marche-planning/marche-planning.component";


const routes: Routes = [
  {path: '', redirectTo: "marche", pathMatch: "full"},

  { path: "marche", component: MarcheListComponent },

  { path: "dashboard", component: DmcdashboardComponent },
  { path: "marche/show/:id", component: MarcheShowComponent },
  

  { path: "contrat", component: ContratListComponent },
  { path: "contrat/show/:id", component: ContratShowComponent },

  { path: "lot", component: LotListComponent },
  { path: "lot/show/:id", component: LotShowComponent },
  { path: "lot/planning/:id/gantt", component: PlanningComponent },

  { path: "dq/show/:id", component: DqShowComponent },
  { path: "dq/show/:id/gantt/DQ", component: DqComponent },
  { path: "dq/show/:id/gantt/BPU", component: BpuComponent },
  { path: "dq/show/:id/gantt/DQE", component: DqeComponent },

  { path: "planning/marches", component: MarchePlanningComponent },

  { path: "parametres", component: ParametreDmcComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DmcRoutingModule { }
