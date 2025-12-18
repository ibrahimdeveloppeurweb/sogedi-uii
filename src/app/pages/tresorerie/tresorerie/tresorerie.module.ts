import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TresorerieRoutingModule } from './tresorerie-routing.module';
import { TresorerieAddComponent } from './tresorerie-add/tresorerie-add.component';
import { TresorerieListComponent } from './tresorerie-list/tresorerie-list.component';
import { TresorerieShowComponent } from './tresorerie-show/tresorerie-show.component';
import { SharedModule } from '@shared/shared.module';
import { FinanceModule } from '../finance.module';

@NgModule({
  declarations: [
    // TresorerieAddComponent,
    // TresorerieListComponent,
    // TresorerieShowComponent,
  ],
  imports: [
    CommonModule,
    TresorerieRoutingModule,
    SharedModule,
  ]
})
export class TresorerieModule { }
