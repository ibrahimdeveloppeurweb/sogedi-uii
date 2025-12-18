import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { ApprovisionnementAddComponent } from '../approvisionnement-add/approvisionnement-add.component';
import { ApprovisionnementShowComponent } from '../approvisionnement-show/approvisionnement-show.component';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ApprovisionnementService } from '@core/services/parc-auto/approvisionnemnt.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { Approvisionnement } from '@core/models/tresorerie/approvisionnement';

@Component({
  selector: 'app-appro-list',
  templateUrl: './approvisionnement-list.component.html',
  styleUrls: ['./approvisionnement-list.component.scss']
})
export class ApprovisionnementListComponent implements OnInit {
  @Input() appros: Approvisionnement[];
  userSession = Globals.user;

  dtOptions: any = {};
  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private approService: ApprovisionnementService,
    private permissionsService: NgxPermissionsService,
    private tokenService: TokenStorageService    
  ) {
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);    
  }

  ngOnInit() {
    this.dtOptions = Globals.dataTable;
    this.emitter.event.subscribe((data) => {
      if (data.action === 'APPRO_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'APPRO_UPDATE' || data.action === 'APPRO_VALIDATE') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.appros.unshift(row);
  }
  update(row): void {
    const index = this.appros.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.appros[index] = row;
    }
  }
  edit(row) {
    this.approService.setApprovisionnement(row);
    this.modal(ApprovisionnementShowComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  show(row) {
    this.approService.setApprovisionnement(row);
    this.modal(ApprovisionnementAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  valider(row) {
    this.approService.setApprovisionnement(row);
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }
  printerJournee(row): void {
    this.approService.printer('SHOW', this.userSession.uuid, row.uuid);
  }
}
