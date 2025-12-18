import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MissionAddComponent } from './mission-add/mission-add.component';
import { MissionListComponent } from './mission-list/mission-list.component';
import { MissionShowComponent } from './mission-show/mission-show.component';

const routes: Routes = [
  { path: "", component: MissionListComponent },
  { path: 'add/:id', component: MissionAddComponent },
  { path: "show/:id", component: MissionShowComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MissionRoutingModule { }
