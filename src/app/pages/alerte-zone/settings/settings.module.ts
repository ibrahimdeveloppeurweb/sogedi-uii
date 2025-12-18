import { CommonModule } from '@angular/common';


import { SharedModule } from '@shared/shared.module';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule,} from '@angular/core';
import { SettingsRoutingModule } from './settings-routing.module';

import { ZoneIndustrielleListComponent } from './zone-industrielle/zone-industrielle-list/zone-industrielle-list.component';
import { ZoneIndustrielleAddComponent } from './zone-industrielle/zone-industrielle-add/zone-industrielle-add.component';
import { ZoneIndustrielleShowComponent } from './zone-industrielle/zone-industrielle-show/zone-industrielle-show.component';
import { SettingsComponent } from './settings/settings.component';
import { ImportZoneIndustrielleComponent } from './import-zone-industrielle/import-zone-industrielle.component';


@NgModule({
  declarations: [
    SettingsComponent,
    ZoneIndustrielleListComponent,
    ZoneIndustrielleAddComponent,
    ZoneIndustrielleShowComponent,
    ImportZoneIndustrielleComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    SettingsRoutingModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SettingsModule { }
