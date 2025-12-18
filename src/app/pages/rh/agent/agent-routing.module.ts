import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgentListComponent } from './agent/agent-list/agent-list.component';
import { ContratListComponent } from './contrat/contrat-list/contrat-list.component';
import { AgentShowComponent } from './agent/agent-show/agent-show.component';
import { AgentAddComponent } from './agent/agent-add/agent-add.component';

const routes: Routes = [
  { path: "", component: AgentListComponent },
  { path: 'add/:id', component: AgentAddComponent },
  { path: 'show/:id', component: AgentShowComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentRoutingModule { }
