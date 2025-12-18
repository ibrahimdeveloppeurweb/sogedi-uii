import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentAddComponent } from './agent/agent-add/agent-add.component';
import { AgentListComponent } from './agent/agent-list/agent-list.component';
import { AgentShowComponent } from './agent/agent-show/agent-show.component';
import { AgentRoutingModule } from './agent-routing.module';
import { SharedModule } from '@shared/shared.module';
import { ContratAddComponent } from './contrat/contrat-add/contrat-add.component';
import { ContratListComponent } from './contrat/contrat-list/contrat-list.component';
import { ContratShowComponent } from './contrat/contrat-show/contrat-show.component';
import { ContratResilieComponent } from './contrat/contrat-resilie/contrat-resilie.component';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';


@NgModule({
  declarations: [
    AgentAddComponent,
    AgentListComponent,
    AgentShowComponent,
    ContratAddComponent,
    ContratListComponent,
    ContratShowComponent,
    ContratResilieComponent,

  ],
  imports: [
    SharedModule,
    AgentRoutingModule,
    NgxMaskPipe,
    NgxMaskDirective
 
],
providers: [ provideNgxMask()]
 
})
export class AgentModule { }
