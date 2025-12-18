import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SecurityRoutingModule } from '@security/security-routing.module';
import { UserListComponent } from '@security/user/user-list/user-list.component';
import { UserAddComponent } from '@security/user/user-add/user-add.component';
import { UserProfileComponent } from '@security/user/user-profile/user-profile.component';
import { UserShowComponent } from '@security/user/user-show/user-show.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { PermissionAddComponent } from './permission/permission-add/permission-add.component';
import { PermissionListComponent } from './permission/permission-list/permission-list.component';
import { PermissionShowComponent } from './permission/permission-show/permission-show.component';
import { HistoryComponent } from './history/history.component';
import { LockedComponent } from './locked/locked.component';
import { UserResetPasswordComponent } from '@security/user/user-reset-password/user-reset-password.component';
import { UserEditPasswordComponent } from '@security/user/user-edit-password/user-edit-password.component';


@NgModule({
  declarations: [
    UserAddComponent,
    LockedComponent,
    HistoryComponent,
    UserListComponent,
    UserShowComponent,
    UserProfileComponent,
    PermissionAddComponent,
    PermissionListComponent,
    PermissionShowComponent,
    UserResetPasswordComponent,
    UserEditPasswordComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    SharedModule,
    SecurityRoutingModule
  ]
})
export class SecurityModule { }
