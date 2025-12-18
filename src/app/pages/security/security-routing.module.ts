import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from '@security/user/user-list/user-list.component';
import { UserAddComponent } from '@security/user/user-add/user-add.component';
import { UserProfileComponent } from '@security/user/user-profile/user-profile.component';
import { UserShowComponent } from '@security/user/user-show/user-show.component';
import { PermissionListComponent } from './permission/permission-list/permission-list.component';
import { HistoryComponent } from './history/history.component';
import { LockedComponent } from './locked/locked.component';

const routes: Routes = [
  // Users
  { path: 'users', component: UserListComponent },
  { path: 'users/add', component: UserAddComponent },
  { path: 'users/edit/:id', component: UserAddComponent },
  {path: 'users/profile/:id',component: UserProfileComponent},
  { path: 'users/show/:id', component: UserShowComponent },

  //Permissions
  { path: 'permissions', component: PermissionListComponent },

  //Historiques
  { path: 'histories', component: HistoryComponent },
  //Utilisateurs bloqués
  { path: 'lockeds', component: LockedComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SecurityRoutingModule { }
