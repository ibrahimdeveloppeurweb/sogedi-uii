// Angular import
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';

// Packages import
import {
  DxDataGridModule,
  DxFormModule,
  DxGanttModule,
  DxLoadPanelModule,
  DxPivotGridModule,
  DxTreeListModule,
  DxButtonModule,
  DxSelectBoxModule,
  DxNumberBoxModule,
  DxPopupModule,
  DxTemplateModule
} from "devextreme-angular";

import { CountUpModule } from 'ngx-countup';

import { NgxDocViewerModule } from 'ngx-doc-viewer';
import { NgApexchartsModule } from "ng-apexcharts";
import { FlatpickrModule } from 'angularx-flatpickr';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPermissionsModule } from "ngx-permissions";
import { GoogleMapsModule } from '@angular/google-maps';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { SimplebarAngularModule } from 'simplebar-angular';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { ProgressbarModule } from 'ngx-bootstrap/progressbar';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { AngularDualListBoxModule } from "angular-dual-listbox";
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { DxGnattRessourceComponent } from './components/dx-gnatt-ressource/dx-gnatt-ressource.component';
// Components import
import { TabsModule } from 'ngx-bootstrap/tabs';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ImportComponent } from './components/import/import.component';
import { SearchComponent } from './components/search/search.component';
import { NgbdListSortableHeader } from './directive/sortable.directive';
import { NoDataComponent } from './components/no-data/no-data.component';
import { GanttComponent } from '@shared/components/devextreme/gantt/gantt.component';
import { DocViewerComponent } from './components/files/doc-viewer/doc-viewer.component';
import { EntityFinderComponent } from './components/entity-finder/entity-finder.component';
import { FileUploadComponent } from './components/files/file-upload/file-upload.component';
import { NoPermissionComponent } from './components/no-permission/no-permission.component';
import { BreadcrumbsComponent } from '@shared/components/breadcrumbs/breadcrumbs.component';
import { DatagridComponent } from "@shared/components/devextreme/datagrid/datagrid.component";
import { TreelistComponent } from '@shared/components/devextreme/treelist/treelist.component';
import { PivotgridComponent } from '@shared/components/devextreme/pivotgrid/pivotgrid.component';
import { FolderUploadComponent } from './components/files/folder-upload/folder-upload.component';
import { ConfirmDialogComponent } from '@shared/components/confirm-dialog/confirm-dialog.component';
import { ItineraryManagerComponent } from './components/itinerary-manager/itinerary-manager.component';
import { SearchableSelectComponent } from './components/search/searchable-select/searchable-select.component';
import { NgbDropdownModule, NgbNavModule, NgbPaginationModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { CalendrierItineraryManagerComponent } from './components/calendrier-itinerary-manager/calendrier-itinerary-manager.component';
import { NgWizardModule, NgWizardConfig, THEME } from "ng-wizard";
import { MapItineraryManagerComponent } from './components/map-itinerary-manager/map-itinerary-manager.component';
import {ExcelPreviewComponent} from "@shared/components/excel-preview/excel-preview.component";
import { DocTileComponent } from './components/files/doc-tile/doc-tile.component';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { SignatureComponent } from './components/signature/signature.component';
import { DescriptionComponent } from '@pages/ressource/description/description.component';


const ngWizardConfig: NgWizardConfig = {
  theme: THEME.default,
};

// Composants partagé
const commonComponents = [
  GanttComponent,
  NoDataComponent,
  SearchComponent,
  TreelistComponent,
  DatagridComponent,
  DocTileComponent,
  PivotgridComponent,
  FileUploadComponent,
  BreadcrumbsComponent,
  EntityFinderComponent,
  FolderUploadComponent,
  NoPermissionComponent,
  ExcelPreviewComponent,
  NgbdListSortableHeader,
  SearchableSelectComponent,
  ItineraryManagerComponent,
  MapItineraryManagerComponent,
  CalendrierItineraryManagerComponent,
  SignatureComponent,
  DescriptionComponent,
];

// Modules partagés
const commonModules = [
  FormsModule,
  ReactiveFormsModule,

  //Dx Modules
  DxGanttModule,
  DxDataGridModule,
  DxFormModule,
  DxTreeListModule,
  DxPivotGridModule,
  DxLoadPanelModule,
  DxButtonModule,
  DxSelectBoxModule,
  DxNumberBoxModule,
  DxPopupModule,
  DxTemplateModule,

  // ngx-bootstrap
  TabsModule,
  TooltipModule,
  CountUpModule,
  PopoverModule,
  CollapseModule,
  AccordionModule,
  PaginationModule,
  
  //Ng Bootstrap
  NgbNavModule,
  NgbTooltipModule,
  NgbDropdownModule,
  NgbPaginationModule,
  
  NgxMaskPipe,
  NgSelectModule,
  GoogleMapsModule,
  NgxMaskDirective,
  BsDatepickerModule,
  NgApexchartsModule,
  AngularEditorModule,
  SimplebarAngularModule,
  AngularDualListBoxModule,
];

@NgModule({
  declarations: [
    ImportComponent,
    DocViewerComponent,
    ConfirmDialogComponent,
    commonComponents,
    DxGnattRessourceComponent,
  ],
  imports: [
    CommonModule,
    FlatpickrModule.forRoot(),
    BsDropdownModule.forRoot(),
    ProgressbarModule.forRoot(),
    NgxPermissionsModule.forRoot(),
    NgWizardModule.forRoot(ngWizardConfig),
    commonModules
  ],
  exports: [
    CommonModule,
    BsDropdownModule,
    ProgressbarModule,
    NgWizardModule,
    NgxPermissionsModule,
    FlatpickrModule,
    commonComponents,
    DxGnattRessourceComponent,
    commonModules
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  providers: [
    provideNgxMask(),
  ]
})
export class SharedModule {}
