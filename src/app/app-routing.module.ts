import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

// Component
import { LayoutComponent } from './layouts/layout.component';
import { NoAuthGuard } from '@core/guards/no-auth.guard';
import { LogoutComponent } from '@account/auth/logout/logout.component';
import { UserListComponent } from '@pages/security/user/user-list/user-list.component';
import { UserProfileComponent } from '@pages/security/user/user-profile/user-profile.component';

const routes: Routes = [
  { path: '', redirectTo: '/admin', pathMatch: 'full' },
  { path: "logout", component: LogoutComponent },
  
  { 
    path: 'auth', 
    loadChildren: () => import('./account/account.module').then(m => m.AccountModule),
    canActivate: [NoAuthGuard] 
  },
  { 
    path: 'admin', 
    component: LayoutComponent, 
    loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule), 
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
