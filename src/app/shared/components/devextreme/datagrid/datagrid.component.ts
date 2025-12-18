import {Component, EventEmitter, Input, Output} from '@angular/core';
// @ts-ignore
import frMessages from "devextreme/localization/messages/fr.json";
import { locale, loadMessages } from "devextreme/localization";

interface Column {
  name: string;
  dataField: string;
  datatype: string;
  caption: string;
  alignment: string;
  cellTemplate?:any;
  calculateCellValue?: any;
}

@Component({
  selector: 'app-datagrid',
  templateUrl: './datagrid.component.html',
  styleUrl: './datagrid.component.scss'
})
export class DatagridComponent {

  // Data
  @Input() dataSource: any[] = []

  // DataGrid options
  @Input() allowColumnReordering: boolean = true;
  @Input() showPageSizeSelector: boolean = true;
  @Input() rowAlternationEnabled: boolean = true;
  @Input() allowColumnChooser: boolean = true;
  @Input() allowFixingColumn: boolean = true;
  @Input() allowHeaderFilter: boolean = true;
  @Input() allowSearchPanel: boolean = true;
  @Input() allowGroupPanel: boolean = true;
  @Input() columnAutoWidth: boolean = true;
  @Input() allowFilterRow: boolean = true;
  @Input() showLoadPanel: boolean = true;
  @Input() allowSearch: boolean = true;
  @Input() pageSize: number = 15;
  // Pagination display mode => 'full' | 'compact'
  @Input() actions: any={};
  @Input() showInfo: boolean = true;
  @Input() displayMode: string = 'full';
  @Input() showNavButtons: boolean = true;
  @Input() allowPagination: boolean = true;
  
  @Input() columns: Column[] = [
    { name: 'id', dataField: 'id', datatype: 'number', caption: "Code", alignment: "right", calculateCellValue:(row: any) => row.name},
    { name: 'name', dataField: 'name', datatype: 'string', caption: "Nom", alignment: "right", calculateCellValue: (row: any) => row.id},
    { name: 'email', dataField: 'email', datatype: 'string', caption: "Email", alignment: "right", calculateCellValue:(row: any) => row.email},
  ]
  // @Input() columns: Column[] = [
  //   { name: 'id', dataField: 'id', datatype: 'number', caption: "Code", alignment: "right", calculateCellValue:(row: any) => row.name},
  //   { name: 'name', dataField: 'name', datatype: 'string', caption: "Nom", alignment: "right", calculateCellValue: (row: any) => row.id},
  //   { name: 'email', dataField: 'email', datatype: 'string', caption: "Email", alignment: "right", calculateCellValue:(row: any) => row.email},
  // ]
 
  @Output() selectionChanged = new EventEmitter<any>();
  @Output() editAction = new EventEmitter<any>();
  @Output() detailAction = new EventEmitter<any>();
  @Output() deleteAction = new EventEmitter<any>();
  @Output() printerAction = new EventEmitter<any>();
  @Output() validateAction = new EventEmitter<any>();


  // Selection mode 'single' | 'multiple'
  mode: string = 'none'

  constructor() {
    loadMessages(frMessages)
    locale(navigator.language)
    this.dataSource = [
      { id: 1, name: 'Niando Akossi Jacques Rollins', email: 'niando.a@hotmail.com' },
      { id: 2, name: 'Matio Armel', email: 'a.matio@prodestic.net' },
    ]
  }

  getBadgeClass(data) {
    let badge = ''
    if(['VALIDE'].includes(data)) {
      badge = 'success'
    } else if(['EN COURS'].includes(data)) {
      badge = 'info'
    } else if(['ATTENTE', 'EN ATTENTE', 'EN_ATTENTE'].includes(data)) {
      badge = 'warning'
    } else {
      badge = 'dark'
    }
    return badge;
  }

  getBadgeText(data) {
    let text = ''
    if(['VALIDE'].includes(data)) {
      text = 'VALIDÉ'
    } else if(['EN COURS'].includes(data)) {
      text = 'EN COURS DE VALIDATION'
    } else if(['ATTENTE', 'EN ATTENTE', 'EN_ATTENTE'].includes(data)) {
      text = 'EN ATTENTE DE VALIDATION'
    } else {
      text = 'dark'
    }
    return text;
  }

  onSelectionChanged(e:any) {
    this.selectionChanged.emit(e);
  }

  onDetail(e:any) {
    this.detailAction.emit(e);
  }
  onEdit(e:any) {
    this.editAction.emit(e);
  }
  onValidate(e:any) {
    this.validateAction.emit(e);
  }
  onPrinter(e:any) {
    this.printerAction.emit(e);
  }
  onDelete(e:any) {
    this.deleteAction.emit(e);
  }
  

}
