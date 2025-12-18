import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionRoutingModule } from './gestion-routing.module';
import { TrafficAddComponent } from './traffic/traffic-add/traffic-add.component';
import { TrafficListComponent } from './traffic/traffic-list/traffic-list.component';
import { TrafficShowComponent } from './traffic/traffic-show/traffic-show.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@theme/shared/shared.module';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { BacAddComponent } from './barque/bac-add/bac-add.component';
import { BacListComponent } from './barque/bac-list/bac-list.component';
import { BacShowComponent } from './barque/bac-show/bac-show.component';


@NgModule({
  declarations: [TrafficAddComponent,
    TrafficListComponent,
    TrafficShowComponent,
    BacAddComponent,
    BacListComponent,
    BacShowComponent],
  imports: [
    CommonModule,
    GestionRoutingModule,
    RouterModule,
    SharedModule,
    TooltipModule
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class GestionModule { }
