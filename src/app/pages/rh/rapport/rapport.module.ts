import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RapportRoutingModule } from './rapport-routing.module';
import { RapportComponent } from './rapport/rapport.component';
import { SharedModule } from '@shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RhModule } from '../rh.module';


@NgModule({
  declarations: [
    RapportComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RapportRoutingModule,
  
  ]
})
export class RapportModule { }
