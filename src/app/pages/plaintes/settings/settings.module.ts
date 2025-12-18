import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SettingsRoutingModule } from './settings-routing.module';
import { SettingsComponent } from './settings.component';
import { SharedModule } from '@shared/shared.module';
import { CategoriePlAddComponent } from './categoriePl/categorie-pl-add/categorie-pl-add.component';
import { CategoriePlListComponent } from './categoriePl/categorie-pl-list/categorie-pl-list.component';
import { CategoriePlShowComponent } from './categoriePl/categorie-pl-show/categorie-pl-show.component';
import { CaracteristiquePlAddComponent } from './caracteristique/caracteristique-pl-add/caracteristique-pl-add.component';
import { CaracteristiquePlListComponent } from './caracteristique/caracteristique-pl-list/caracteristique-pl-list.component';
import { CaracteristiquePlShowComponent } from './caracteristique/caracteristique-pl-show/caracteristique-pl-show.component';
import { EtapeTraitementAddComponent } from './etape/etape-traitement-add/etape-traitement-add.component';
import { EtapeTraitementListComponent } from './etape/etape-traitement-list/etape-traitement-list.component';
import { EtapeTraitementShowComponent } from './etape/etape-traitement-show/etape-traitement-show.component';
import { ProcessTraitementAddComponent } from './process/process-traitement-add/process-traitement-add.component';
import { ProcessTraitementListComponent } from './process/process-traitement-list/process-traitement-list.component';
import { ProcessTraitementShowComponent } from './process/process-traitement-show/process-traitement-show.component';


@NgModule({
  declarations: [
    SettingsComponent,
    CategoriePlAddComponent,
    CategoriePlListComponent,
    CategoriePlShowComponent,
    CaracteristiquePlAddComponent,
    CaracteristiquePlListComponent,
    CaracteristiquePlShowComponent,
    EtapeTraitementAddComponent,
    EtapeTraitementListComponent,
    EtapeTraitementShowComponent,
    ProcessTraitementAddComponent,
    ProcessTraitementListComponent,
    ProcessTraitementShowComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    SettingsRoutingModule
  ]
})
export class SettingsModule { }
