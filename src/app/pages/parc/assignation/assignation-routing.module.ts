import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MissionListComponent } from '@pages/parc/assignation/mission/mission-list/mission-list.component';

const routes: Routes = [
  {path:'mission', component: MissionListComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AssignationRoutingModule { }
