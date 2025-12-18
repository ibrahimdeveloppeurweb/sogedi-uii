import { Component, OnInit } from '@angular/core';
import { FilterService } from '@core/services/other/filter.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgxPermissionsService } from 'ngx-permissions';
// import { FormField } from '@core/theme/shared/components/search/search.component';

@Component({
  selector: 'app-memos',
  templateUrl: './memos.component.html',
  styleUrls: ['./memos.component.scss']
})
export class MemosComponent implements OnInit {

  type: string = "MEMOS"
  typeRow = [
    { label: "TOUT", value: "TOUT" },
    { label: "DIRECTION", value: "DIRECTION" }
  ];
  user: any;
  filter: any;
  memos: any[]= [];
  // dtOptions: any = Globals.dataTable;
  directions: any[] = [];
  
  event = {
    categorie: null,
    code: null,
    count: 10,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    label: null,
    libelle: null,
    autre: null,
    ordre: "ASC",
    type: "DG",
    uuid: null
  }
  countRow = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" },
    { key: "200", value: "200" }
  ];
  // inputs: FormField<string>[] = [
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: "direction",
  //     label: "Direction",
  //     top: true,
  //     multiple: false,
  //     options: this.directions,
  //     groups: ["DIRECTION"],
  //     column: 4
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'dateD',
  //     type: 'date',
  //     label: 'Date de début',
  //     groups: ['ALL'],
  //     top: false,
  //     column: 4
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'dateF',
  //     type: 'date',
  //     label: 'Date de fin',
  //     groups: ['ALL'],
  //     top: false,
  //     column: 4
  //   }),
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: 'count',
  //     label: 'Nombre',
  //     options: this.countRow,
  //     groups: ['ALL'],
  //     top: false,
  //     column: 4
  //   }),
  // ];

  constructor(
    private filterService: FilterService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    this.user = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')) : null;
    // this.memosService.getList(this.user.agent).subscribe(res => { this.memos = res; })
    this.onFilter(this.event);
  }

  ngOnInit() {
  }

  onChangeLoad($event) {}

  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.memos = [];
    // this.filterService.search($event, 'rh/agent', this.user.agent).subscribe(
    //   res => {
    //     this.filter = this.filterService.filter
    //     if(this.type === 'MEMOS'){
    //       this.memos = res.data;
    //       return this.memos;
    //     }
    // }, err => { })
  }

  onPrinter() {
    // if(this.type === 'MEMOS') {
    //   this.memosService.getPrinter('LISTE', this.user.uuid, this.filter);
    // }
  }

  onExport() {
    // if(this.type === 'MEMOS') {
    //   this.memosService.getExport(this.user.uuid, this.filter);
    // }
  }

}
