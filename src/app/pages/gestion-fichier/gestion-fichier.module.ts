import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionFichierRoutingModule } from './gestion-fichier-routing.module';
import { ManagerComponent } from './manager/manager.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
// import { BsDatepickerModule, BsDropdownModule, TooltipModule } from 'ngx-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
// import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DxButtonModule, DxCheckBoxModule, DxDateBoxModule, DxFileManagerModule, DxFormModule, DxGanttModule, DxLoadPanelModule, DxNumberBoxModule, DxPopupModule, DxSelectBoxModule } from 'devextreme-angular';
import { PartageComponent } from './partage/partage.component';
import { AngularDualListBoxModule } from 'angular-dual-listbox';
import { FileManagerComponent } from './file-manager/file-manager.component';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ShareModalComponent } from './file-share/share-modal.component';
import { NgxDocViewerModule } from 'ngx-doc-viewer';
import { ShareManagementComponent } from './share-management/share-management.component';


@NgModule({
  declarations: [ManagerComponent, PartageComponent, FileManagerComponent, ShareModalComponent, ShareManagementComponent],
  imports: [
    CommonModule,
    GestionFichierRoutingModule,
    RouterModule,
    SharedModule,
    // TooltipModule,
    // BsDropdownModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    // BsDatepickerModule.forRoot(),
    NgbModalModule,
    // FontAwesomeModule,
    DxFileManagerModule,
    DxPopupModule,
    ModalModule,
    DxFileManagerModule,
    DxButtonModule,
    DxLoadPanelModule,
    DxPopupModule,
    DxFormModule,
    NgxDocViewerModule,
    AngularDualListBoxModule,
  ],
  exports: [
    ManagerComponent,
    PartageComponent
  ],
  schemas: [
    NO_ERRORS_SCHEMA,
    CUSTOM_ELEMENTS_SCHEMA,
  ]
})
export class GestionFichierModule { }
