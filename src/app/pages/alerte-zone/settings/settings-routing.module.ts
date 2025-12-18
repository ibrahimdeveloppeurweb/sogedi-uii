import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZoneIndustrielleListComponent } from './zone-industrielle/zone-industrielle-list/zone-industrielle-list.component';

const routes: Routes = [
  { 
    path: '',
     component: ZoneIndustrielleListComponent 
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule { }
