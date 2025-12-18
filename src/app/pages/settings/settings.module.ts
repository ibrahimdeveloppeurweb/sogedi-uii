import { CommonModule } from '@angular/common';


import { SharedModule } from '@shared/shared.module';
import { GeneralComponent } from './general/general.component';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule,} from '@angular/core';
import { SettingsRoutingModule } from './settings-routing.module';
import { SettingsComponent } from './settings/settings.component';
import { GroupeAddComponent } from './groupe/groupe-add/groupe-add.component';
import { GroupeShowComponent } from './groupe/groupe-show/groupe-show.component';
import { GroupeListComponent } from './groupe/groupe-list/groupe-list.component';
import { ServiceAddComponent } from './service/service-add/service-add.component';
import { ServiceListComponent } from './service/service-list/service-list.component';
import { ServiceShowComponent } from './service/service-show/service-show.component';
import { DirectionAddComponent } from './direction/direction-add/direction-add.component';
import { DirectionListComponent } from './direction/direction-list/direction-list.component';
import { DirectionShowComponent } from './direction/direction-show/direction-show.component';
import { DepartementAddComponent } from './departement/departement-add/departement-add.component';
import { DepartementListComponent } from './departement/departement-list/departement-list.component';
import { DepartementShowComponent } from './departement/departement-show/departement-show.component';


@NgModule({
  declarations: [
    GeneralComponent,
    SettingsComponent,
    GroupeAddComponent,
    GroupeListComponent,
    GroupeShowComponent,
    ServiceAddComponent,
    ServiceListComponent,
    ServiceShowComponent,
    DirectionAddComponent,
    DirectionListComponent,
    DirectionShowComponent,
    DepartementAddComponent,
    DepartementListComponent,
    DepartementShowComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    SettingsRoutingModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SettingsModule { }
