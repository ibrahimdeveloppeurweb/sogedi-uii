import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralComponent } from './general/general.component';
import { GroupeListComponent } from './groupe/groupe-list/groupe-list.component';
import { ServiceListComponent } from './service/service-list/service-list.component';
import { DirectionListComponent } from './direction/direction-list/direction-list.component';
import { DepartementListComponent } from './departement/departement-list/departement-list.component';

const routes: Routes = [
  {
    path: "",
    component: GeneralComponent
  },
  { 
    path: 'groupe',
     component: GroupeListComponent 
  },
  { 
    path: 'service', 
    component: ServiceListComponent

  },
  { 
    path: 'direction', 
    component: DirectionListComponent 
  },
  { 
    path: 'departement',
     component: DepartementListComponent 
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule { }
