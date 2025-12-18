import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriePlListComponent } from './categoriePl/categorie-pl-list/categorie-pl-list.component';
import { CaracteristiquePlListComponent } from './caracteristique/caracteristique-pl-list/caracteristique-pl-list.component';
import { EtapeTraitementListComponent } from './etape/etape-traitement-list/etape-traitement-list.component';
import { ProcessTraitementListComponent } from './process/process-traitement-list/process-traitement-list.component';

const routes: Routes = [

    {path: '', redirectTo: "categorie", pathMatch: "full"},

    { path: "categorie", component: CategoriePlListComponent },
    { path: "caracteristique", component: CaracteristiquePlListComponent },
    { path: "etape", component: EtapeTraitementListComponent },
    { path: "process", component: ProcessTraitementListComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule { }
