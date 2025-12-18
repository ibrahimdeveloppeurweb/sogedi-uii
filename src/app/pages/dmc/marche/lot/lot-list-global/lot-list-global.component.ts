import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Lot } from '@core/models/dmc/lot';
import { LotService } from '@core/services/dmc/lot.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgxPermissionsService } from 'ngx-permissions';
import { DxDataGridComponent } from 'devextreme-angular';
import { locale, loadMessages } from "devextreme/localization";
import * as moment from 'moment';
import 'moment/locale/fr';
//@ts-ignore
import fr from "devextreme/localization/messages/fr.json";

@Component({
  selector: 'app-lot-list-global',
  templateUrl: './lot-list-global.component.html',
  styleUrls: ['./lot-list-global.component.scss']
})
export class LotListGlobalComponent implements OnInit {

  @Input() lots: Lot[];
  dtOptions: any = {};

  // Instance
  @ViewChild(DxDataGridComponent, { static: false }) dataGrid: DxDataGridComponent;

  constructor(
    public router: Router,
    private lotService: LotService,
    private permissionsService: NgxPermissionsService
  ) {
    moment.locale('fr');
    loadMessages(fr);
    locale(navigator.language);
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
   }

  ngOnInit(): void {
    // this.dtOptions = Globals.dataTable;
  }

  showLot(row){
    this.lotService.setLot(row);
    this.router.navigate(['/admin/dmc/lot/show/' + row.uuid]);
  }

}
