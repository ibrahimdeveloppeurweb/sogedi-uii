import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdministrationComponent } from './administration.component';
import { VisiteListComponent } from './visite/visite-list/visite-list.component';
import { VidangeListComponent } from './vidange/vidange-list/vidange-list.component';
import { ChauffeurShowComponent } from './chauffeur/chauffeur-show/chauffeur-show.component';
import { ChauffeurListComponent } from './chauffeur/chauffeur-list/chauffeur-list.component';
import { AssuranceListComponent } from './assurance/assurance-list/assurance-list.component';
import { AssuranceShowComponent } from './assurance/assurance-show/assurance-show.component';
import { PatenteListComponent } from './patente/patente-list/patente-list.component';
import { ContraventionListComponent } from './contravention/contravention-list/contravention-list.component';
import { StationnementListComponent } from './stationnement/stationnement-list/stationnement-list.component';

const routes: Routes = [
  { path: '',component: AdministrationComponent},
  { path: "chauffeurs", component: ChauffeurListComponent },
  { path: "chauffeurs/show/:id", component: ChauffeurShowComponent },
  { path: "assurance/show/:id", component: AssuranceShowComponent },
  { path: "assurances", component: AssuranceListComponent },
  { path: "vidanges", component: VidangeListComponent },
  { path: "visites", component: VisiteListComponent },
  { path: "stationnements", component: StationnementListComponent },
  { path: "patentes", component: PatenteListComponent },
  { path: "contraventions", component: ContraventionListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdministrationRoutingModule { }
