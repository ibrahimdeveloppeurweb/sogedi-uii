import { NgModule,NO_ERRORS_SCHEMA,
  CUSTOM_ELEMENTS_SCHEMA, } from '@angular/core';

  import { SharedModule } from '@shared/shared.module';
import { AdministrationComponent } from './administration.component';
import { AdministrationRoutingModule } from './administration-routing.module';
import { VisiteAddComponent } from './visite/visite-add/visite-add.component';
import { VisiteListComponent } from './visite/visite-list/visite-list.component';
import { VisiteShowComponent } from './visite/visite-show/visite-show.component';
import { VidangeAddComponent } from './vidange/vidange-add/vidange-add.component';
import { VidangeListComponent } from './vidange/vidange-list/vidange-list.component';
import { VidangeShowComponent } from './vidange/vidange-show/vidange-show.component';
import { AssuranceAddComponent } from './assurance/assurance-add/assurance-add.component';
import { ChauffeurAddComponent } from './chauffeur/chauffeur-add/chauffeur-add.component';
import { ChauffeurListComponent } from './chauffeur/chauffeur-list/chauffeur-list.component';
import { ChauffeurShowComponent } from './chauffeur/chauffeur-show/chauffeur-show.component';
import { AssuranceListComponent } from './assurance/assurance-list/assurance-list.component';
import { AssuranceShowComponent } from './assurance/assurance-show/assurance-show.component';
import { StationnementAddComponent } from './stationnement/stationnement-add/stationnement-add.component';
import { StationnementListComponent } from './stationnement/stationnement-list/stationnement-list.component';
import { StationnementShowComponent } from './stationnement/stationnement-show/stationnement-show.component';

import { PatenteAddComponent } from './patente/patente-add/patente-add.component';
import { PatenteListComponent } from './patente/patente-list/patente-list.component';
import { PatenteShowComponent } from './patente/patente-show/patente-show.component';
import { ContraventionAddComponent } from './contravention/contravention-add/contravention-add.component';
import { ContraventionListComponent } from './contravention/contravention-list/contravention-list.component';
import { ContraventionShowComponent } from './contravention/contravention-show/contravention-show.component';


@NgModule({
  declarations: [
    AdministrationComponent,
    ChauffeurAddComponent,
    ChauffeurListComponent,
    ChauffeurShowComponent,
    AssuranceAddComponent,
    AssuranceListComponent,
    AssuranceShowComponent,
    VidangeAddComponent,
    VidangeListComponent,
    VidangeShowComponent,
    VisiteAddComponent,
    VisiteListComponent,
    VisiteShowComponent,
    StationnementAddComponent,
    StationnementListComponent,
    StationnementShowComponent,
    PatenteAddComponent,
    PatenteListComponent,
    PatenteShowComponent,
    ContraventionAddComponent,
    ContraventionListComponent,
    ContraventionShowComponent,
  ],
  imports: [
    AdministrationRoutingModule,
    SharedModule
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class AdministrationModule { }
