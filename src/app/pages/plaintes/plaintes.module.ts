// import { AgmCoreModule } from '@agm/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TabsModule } from 'ngx-bootstrap/tabs';
// import { AgmDrawingModule } from '@agm/drawing';
// import { NgxSmoothDnDModule } from 'ngx-smooth-dnd';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
// import { DataTablesModule } from 'angular-datatables';
// import { ArchwizardModule } from 'angular-archwizard';
import { NgxPermissionsModule } from 'ngx-permissions';
import { HttpClientModule } from '@angular/common/http';
import { DxButtonModule, DxDataGridModule, DxDateBoxModule, DxFileManagerModule, DxNumberBoxModule, DxSortableModule, DxTemplateModule } from 'devextreme-angular';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { FullCalendarModule } from '@fullcalendar/angular';
import { NgbModalModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
// import { CalendarModule, DateAdapter } from 'angular-calendar';
import { PlaintesRoutingModule } from './plaintes-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';
// import { AgmSnazzyInfoWindowModule } from '@agm/snazzy-info-window';
// import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { PlainteComponent } from '@pages/plaintes/plainte/plainte.component';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, NgModule } from '@angular/core';
import { MessageAddComponent } from './message/message-add/message-add.component';
import { PlainteAddComponent } from './plainte/plainte-add/plainte-add.component';
import { PlainteListComponent } from './plainte/plainte-list/plainte-list.component';
import { PlainteShowComponent } from './plainte/plainte-show/plainte-show.component';
import { MessageListComponent } from './message/message-list/message-list.component';
import { PlainteAddItemComponent } from './plainte/plainte-add-item/plainte-add-item.component';
import { PlainteDashboardComponent } from './plainte/plainte-dashboard/plainte-dashboard.component';
import { IndemnisationInfosComponent } from './indemnisation/indemnisation-infos/indemnisation-infos.component';
import { IndemnisationSelectComponent } from './indemnisation/indemnisation-select/indemnisation-select.component';
import { MailingSubscriberAddComponent } from './mailing-subscriber/mailing-subscriber-add/mailing-subscriber-add.component';
import { MailingSubscriberListComponent } from './mailing-subscriber/mailing-subscriber-list/mailing-subscriber-list.component';
import { PlaingantAddComponent } from './plaingnant/plaingant-add/plaingant-add.component';
import { PlaingantListComponent } from './plaingnant/plaingant-list/plaingant-list.component';
import { PlaingantShowComponent } from './plaingnant/plaingant-show/plaingant-show.component';
import { QualificationAddComponent } from './plainte/qualification-add/qualification-add.component';
import { NoteTraitementAddComponent } from './plainte/note-traitement/note-traitement-add/note-traitement-add.component';
import { NoteTraitementListComponent } from './plainte/note-traitement/note-traitement-list/note-traitement-list.component';
// import { ChartsModule } from 'ng2-charts';
import { MaintenanceModule } from '../maintenance/maintenance.module';
import { FileComponent } from './plainte/file/file.component';

@NgModule({
  declarations: [
    PlainteComponent,
    PlainteAddItemComponent,
    MessageListComponent,
    IndemnisationInfosComponent,
    MailingSubscriberAddComponent,
    MailingSubscriberListComponent,
    // PlainteDashboardComponent,
    // PlainteAddComponent,
    PlaingantAddComponent,
    PlaingantListComponent,
    PlaingantShowComponent,
    // QualificationAddComponent,
    // NoteTraitementAddComponent,
    // NoteTraitementListComponent,
    FileComponent

  ],
  imports: [
    // ChartsModule,
    // MaintenanceModule,
    NgbPaginationModule,
    DxButtonModule,
    DxTemplateModule,
    DxDateBoxModule,
    DxNumberBoxModule,
    DxSortableModule,
    DxDataGridModule,

    // NgxSmoothDnDModule,
    CommonModule,
    PlaintesRoutingModule,
    TabsModule,
    FormsModule,
    RouterModule,
    SharedModule,
    PopoverModule,
    TooltipModule,
    NgSelectModule,
    NgbModalModule,
    // CalendarModule,
    AccordionModule,
    BsDropdownModule,
    HttpClientModule,
    // DataTablesModule,
    // AgmDrawingModule,
    // ArchwizardModule,
    FullCalendarModule,
    // NgxSmoothDnDModule,
    BsDatepickerModule,
    ReactiveFormsModule,
    DxFileManagerModule,
    // CalendarModule.forRoot({
    //   provide: DateAdapter,
    //   useFactory: adapterFactory
    // }),
    // AgmSnazzyInfoWindowModule,
    // NgxPermissionsModule.forRoot(),
    // AgmCoreModule.forRoot({
    //   apiKey: 'AIzaSyAsgJMySFMM_q5dv42LbxY4BPMNXSE38K4',
    //   libraries: ["places", 'drawing', 'geometry']
    // })
  ],
  // entryComponents: [
  //   MessageAddComponent,
  //   PlainteAddComponent,
  //   PlaingantAddComponent,
  //   PlaingantListComponent,
  //   PlaingantShowComponent,
  //   CategoriePlAddComponent,
  //   CategoriePlListComponent,
  //   CategoriePlShowComponent,
  //   IndemnisationInfosComponent,
  //   IndemnisationSelectComponent,
  //   CaracteristiquePlAddComponent,
  //   CaracteristiquePlListComponent,
  //   CaracteristiquePlShowComponent,
  //   EtapeTraitementAddComponent,
  //   EtapeTraitementListComponent,
  //   EtapeTraitementShowComponent,
  //   ProcessTraitementShowComponent,
  //   ProcessTraitementListComponent,
  //   ProcessTraitementAddComponent,
  //   QualificationAddComponent,
  //   NoteTraitementAddComponent,
  //   FileComponent
  // ],
  exports: [
    PlainteComponent,
    FileComponent
  ],
  schemas: [
    NO_ERRORS_SCHEMA,
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class PlaintesModule { }
