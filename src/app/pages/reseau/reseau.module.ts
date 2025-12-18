import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReseauRoutingModule } from '@reseau/reseau-routing.module';
import { ReleveAddComponent } from '@reseau/releve/releve-add/releve-add.component';
import { ReleveListComponent } from '@reseau/releve/releve-list/releve-list.component';
import { ReleveShowComponent } from '@reseau/releve/releve-show/releve-show.component';
import { EntretienAddComponent } from '@reseau/entretien/entretien-add/entretien-add.component';
import { EntretienListComponent } from '@reseau/entretien/entretien-list/entretien-list.component';
import { EntretienShowComponent } from '@reseau/entretien/entretien-show/entretien-show.component';
import { CartographieModule } from '@reseau/cartographie/cartographie.module';
import { RouterModule } from '@angular/router';
import { GestionModule } from '@gestion/gestion.module';
import { SharedModule } from '@theme/shared/shared.module';


@NgModule({
  declarations: [
    ReleveAddComponent,
    ReleveListComponent,
    ReleveShowComponent,
    EntretienAddComponent,
    EntretienListComponent,
    EntretienShowComponent,
    ],
  imports: [
    CommonModule,
    SharedModule,
    ReseauRoutingModule,
    CartographieModule,
    GestionModule,
    RouterModule
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ],
})
export class ReseauModule { }
