import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Page Route
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';
import { RouterModule, Routes } from '@angular/router';
import { ValidationComponent } from './validation/validation.component';
import { ValidationModalComponent } from './validation-modal/validation-modal.component';

const validationRoutes: Routes = [
  { path: ':fonction', component: ValidationComponent }
]

@NgModule({
  declarations: [
    ValidationComponent,
    ValidationModalComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild(validationRoutes),
    ReactiveFormsModule,
  ]
})
export class ValidationModule { }
