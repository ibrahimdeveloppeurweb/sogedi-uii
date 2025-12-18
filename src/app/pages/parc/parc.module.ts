import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ParcRoutingModule } from './parc-routing.module';
import { SharedModule } from '@shared/shared.module';
import { AdministrationModule } from './administration/administration.module';
import { ParcAutoComponent } from '@pages/parametre/parc-auto/parc-auto.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FlotteModule } from './flotte/flotte.module';
import { MarqueListComponent } from '@pages/parametre/parc-auto/marque/marque-list/marque-list.component';
import { MarqueAddComponent } from '@pages/parametre/parc-auto/marque/marque-add/marque-add.component';
import { MarqueShowComponent } from '@pages/parametre/parc-auto/marque/marque-show/marque-show.component';
import { ModeleListComponent } from '@pages/parametre/parc-auto/modele/modele-list/modele-list.component';
import { ModeleShowComponent } from '@pages/parametre/parc-auto/modele/modele-show/modele-show.component';
import { ModeleAddComponent } from '@pages/parametre/parc-auto/modele/modele-add/modele-add.component';
import { SerieListComponent } from '@pages/parametre/parc-auto/serie/serie-list/serie-list.component';
import { SerieShowComponent } from '@pages/parametre/parc-auto/serie/serie-show/serie-show.component';
import { SerieAddComponent } from '@pages/parametre/parc-auto/serie/serie-add/serie-add.component';
import { CategorieListComponent } from '@pages/parametre/parc-auto/categorie/categorie-list/categorie-list.component';
import { CategorieShowComponent } from '@pages/parametre/parc-auto/categorie/categorie-show/categorie-show.component';
import { CategorieAddComponent } from '@pages/parametre/parc-auto/categorie/categorie-add/categorie-add.component';
import { CarburantListComponent } from '@pages/parametre/parc-auto/carburant/carburant-list/carburant-list.component';
import { CarburantShowComponent } from '@pages/parametre/parc-auto/carburant/carburant-show/carburant-show.component';
import { CarburantAddComponent } from '@pages/parametre/parc-auto/carburant/carburant-add/carburant-add.component';
import { CategorieReparationListComponent } from '@pages/parametre/parc-auto/categorie-reparation/categorie-reparation-list/categorie-reparation-list.component';
import { CategorieReparationShowComponent } from '@pages/parametre/parc-auto/categorie-reparation/categorie-reparation-show/categorie-reparation-show.component';
import { CategorieReparationAddComponent } from '@pages/parametre/parc-auto/categorie-reparation/categorie-reparation-add/categorie-reparation-add.component';
import { MaintenanceModule } from '@pages/parc/maintenance/maintenance.module';
import { ParcDashboardComponent } from './parc-dashboard/parc-dashboard.component';

// Modules temporairement commentés pour résoudre les erreurs de compilation
// import { SortieModule } from './sortie/sortie.module';
// import { MaintenanceModule } from './maintenance/maintenance.module';
// import { ConsommationModule } from './consommation/consommation.module';

@NgModule({
  declarations: [
    ParcAutoComponent,
    MarqueListComponent,    
    MarqueShowComponent,    
    MarqueAddComponent,  
    ModeleAddComponent,  
    ModeleShowComponent,  
    ModeleListComponent,  
    SerieListComponent,  
    SerieAddComponent,  
    SerieShowComponent,
    ParcDashboardComponent,  
    CategorieListComponent,
    CategorieShowComponent,
    CategorieAddComponent,
    CarburantListComponent,
    CarburantShowComponent,
    CarburantAddComponent,
    CategorieReparationAddComponent,
    CategorieReparationShowComponent,
    CategorieReparationListComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    ParcRoutingModule,
    HttpClientModule,
    FlotteModule,
    AdministrationModule,
    ReactiveFormsModule,
    MaintenanceModule    
  ],
  exports: [
      ParcDashboardComponent
    ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class ParcModule { }
