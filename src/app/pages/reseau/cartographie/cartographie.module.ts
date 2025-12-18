import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CartographieRoutingModule } from './cartographie-routing.module';
import { CartographieAddComponent } from './cartographie/cartographie-add/cartographie-add.component';
import { CartographieListComponent } from './cartographie/cartographie-list/cartographie-list.component';
import { CartographieShowComponent } from './cartographie/cartographie-show/cartographie-show.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@theme/shared/shared.module';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { SurveillanceAddComponent } from './surveillance/surveillance-add/surveillance-add.component';
import { SurveillanceListComponent } from './surveillance/surveillance-list/surveillance-list.component';
import { SurveillanceShowComponent } from './surveillance/surveillance-show/surveillance-show.component';
import { SignalisationAddComponent } from './signalisation/signalisation-add/signalisation-add.component';
import { SignalisationListComponent } from './signalisation/signalisation-list/signalisation-list.component';
import { SignalisationShowComponent } from './signalisation/signalisation-show/signalisation-show.component';


@NgModule({
  declarations: [CartographieAddComponent,
    CartographieListComponent,
    CartographieShowComponent,
    SurveillanceAddComponent,
    SurveillanceListComponent,
    SurveillanceShowComponent,
    SignalisationAddComponent,
    SignalisationListComponent,
    SignalisationShowComponent
  ],
  imports: [
    CommonModule,
    CartographieRoutingModule,
    RouterModule,
    SharedModule,
    TooltipModule
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class CartographieModule { }
