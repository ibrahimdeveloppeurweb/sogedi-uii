import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { RhRoutingModule } from './rh-routing.module';
import { RhComponent } from '@pages/parametre/rh/rh.component';
import { AnneeAddComponent } from '@pages/parametre/rh/annee/annee-add/annee-add.component';
import { AnneeListComponent } from '@pages/parametre/rh/annee/annee-list/annee-list.component';
import { AnneeShowComponent } from '@pages/parametre/rh/annee/annee-show/annee-show.component';
import { CircuitListComponent } from '@pages/parametre/rh/circuit/circuit-list/circuit-list.component';
import { CircuitAddComponent } from '@pages/parametre/rh/circuit/circuit-add/circuit-add.component';
import { CircuitShowComponent } from '@pages/parametre/rh/circuit/circuit-show/circuit-show.component';
import { GradeAddComponent } from '@pages/parametre/rh/grade/grade-add/grade-add.component';
import { GradeListComponent } from '@pages/parametre/rh/grade/grade-list/grade-list.component';
import { GradeShowComponent } from '@pages/parametre/rh/grade/grade-show/grade-show.component';
import { FonctionAddComponent } from '@pages/parametre/rh/fonction/fonction-add/fonction-add.component';
import { FonctionListComponent } from '@pages/parametre/rh/fonction/fonction-list/fonction-list.component';
import { FonctionShowComponent } from '@pages/parametre/rh/fonction/fonction-show/fonction-show.component';
import { ProcessusAddComponent } from '@pages/parametre/rh/processus/processus-add/processus-add.component';
import { ProcessusShowComponent } from '@pages/parametre/rh/processus/processus-show/processus-show.component';
import { ProcessusListComponent } from '@pages/parametre/rh/processus/processus-list/processus-list.component';
import { CategorieAddComponent } from '@pages/parametre/rh/categorie/categorie-add/categorie-add.component';
import { CategorieListComponent } from '@pages/parametre/rh/categorie/categorie-list/categorie-list.component';
import { CategorieShowComponent } from '@pages/parametre/rh/categorie/categorie-show/categorie-show.component';
import { NgxPermissionsModule } from 'ngx-permissions';
import { RhDashboardComponent } from './rh-dashboard/rh-dashboard.component';
import { NgApexchartsModule } from "ng-apexcharts";
import { AbsenceMotifAddComponent } from '@pages/parametre/rh/absence-motif/absence-motif-add/absence-motif-add.component';
import { AbsenceMotifShowComponent } from '@pages/parametre/rh/absence-motif/absence-motif-show/absence-motif-show.component';
import { AbsenceMotifListComponent } from '@pages/parametre/rh/absence-motif/absence-motif-list/absence-motif-list.component';
import { ValideurListComponent } from '@pages/parametre/rh/valideur/valideur-list/valideur-list.component';
import { ValideurAddComponent } from '@pages/parametre/rh/valideur/valideur-add/valideur-add.component';
import { ValideurShowComponent } from '@pages/parametre/rh/valideur/valideur-show/valideur-show.component';
import { FerieAddComponent } from '@pages/parametre/rh/ferie/ferie-add/ferie-add.component';
import { FerieListComponent } from '@pages/parametre/rh/ferie/ferie-list/ferie-list.component';
import { FerieShowComponent } from '@pages/parametre/rh/ferie/ferie-show/ferie-show.component';
import { PrimeAddComponent } from '@pages/parametre/rh/prime/prime-add/prime-add.component';
import { PrimeListComponent } from '@pages/parametre/rh/prime/prime-list/prime-list.component';
import { PrimeShowComponent } from '@pages/parametre/rh/prime/prime-show/prime-show.component';
import { PrimeCategorieListComponent } from '@pages/parametre/rh/prime-categorie/prime-categorie-list/prime-categorie-list.component';
import { PrimeCategorieAddComponent } from '@pages/parametre/rh/prime-categorie/prime-categorie-add/prime-categorie-add.component';
import { PrimeCategorieShowComponent } from '@pages/parametre/rh/prime-categorie/prime-categorie-show/prime-categorie-show.component';

@NgModule({
  declarations: [
    RhComponent,
    RhDashboardComponent,
    AnneeAddComponent,
    AnneeListComponent,
    AnneeShowComponent,
    CircuitListComponent,
    CircuitAddComponent,
    CircuitShowComponent,
    GradeAddComponent,
    GradeListComponent,
    GradeShowComponent,
    FonctionAddComponent,
    FonctionListComponent,
    FonctionShowComponent,
    CategorieAddComponent,
    CategorieListComponent,
    CategorieShowComponent,
    ProcessusAddComponent,
    ProcessusShowComponent,
    ProcessusListComponent,
    AbsenceMotifAddComponent,
    AbsenceMotifShowComponent,
    AbsenceMotifListComponent,
    ValideurListComponent,
    ValideurAddComponent,
    ValideurShowComponent,
    FerieAddComponent,
    FerieListComponent,
    FerieShowComponent,
    PrimeAddComponent,
    PrimeListComponent,
    PrimeShowComponent,
    PrimeCategorieListComponent,
    PrimeCategorieAddComponent,
    PrimeCategorieShowComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RhRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgApexchartsModule,
  ],
   exports: [
    RhDashboardComponent
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class RhModule { }
