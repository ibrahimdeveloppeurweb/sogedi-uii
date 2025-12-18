import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PndListComponent } from './pnd/pnd-list/pnd-list.component';
import { PndShowComponent } from './pnd/pnd-show/pnd-show.component';
import { ProjetAddComponent } from './projet/projet-add/projet-add.component';
import { ProjetListComponent } from './projet/projet-list/projet-list.component';
import { ProjetShowComponent } from './projet/projet-show/projet-show.component';
import { ProgrammeListComponent } from './programme/programme-list/programme-list.component';
import { ProgrammeShowComponent } from './programme/programme-show/programme-show.component';
import { ParametreProjetComponent } from './parametre/parametre-projet/parametre-projet.component';
import { GroupeProjetAddComponent } from './groupe-projet/groupe-projet-add/groupe-projet-add.component';
import { GroupeProjetListComponent } from './groupe-projet/groupe-projet-list/groupe-projet-list.component';
import { GroupeProjetShowComponent } from './groupe-projet/groupe-projet-show/groupe-projet-show.component';
import { AttachementAddComponent } from './attachement/attachement-add/attachement-add.component';
import { AttachementShowComponent } from './attachement/attachement-show/attachement-show.component';
import { ConstatShowComponent } from './suivi-projet/constat/constat-show/constat-show.component';
import { BailleurShowComponent } from './parametre/bailleur/bailleur-show/bailleur-show.component';

const routes: Routes = [
  {path: '', redirectTo: "projets", pathMatch: "full"},

  // PND
  { path: "pnds", component: PndListComponent },
  { path: "pnd/show/:id", component: PndShowComponent },

  // Prorammes
  { path: "programmes", component: ProgrammeListComponent },
  { path: "programme/show/:id", component: ProgrammeShowComponent },

  // Groupe de projet
  { path: "groupes", component: GroupeProjetListComponent },
  { path: "groupe/add", component: GroupeProjetAddComponent },
  { path: "groupe/edit/:id", component: GroupeProjetAddComponent },
  { path: "groupe/show/:id", component: GroupeProjetShowComponent },
  
  // Projects
  { path: "projets", component: ProjetListComponent },
  { path: "projet/add", component: ProjetAddComponent },
  { path: "projet/edit/:id", component: ProjetAddComponent },
  { path: "projet/show/:id", component: ProjetShowComponent },
  
  { path: "bailleurs/show/:id", component: BailleurShowComponent },

  { path: "constat/show/:id", component: ConstatShowComponent },
  { path: "attachement/new/:id", component: AttachementAddComponent },
    { path: "attachement/show/:id", component: AttachementShowComponent },



  { path: "parametre", component: ParametreProjetComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjetRoutingModule { }
