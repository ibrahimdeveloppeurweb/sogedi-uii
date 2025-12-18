import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit } from '@angular/core';

import { Certificat } from '@core/models/tiers/certificat';
// import { Globals } from '@core/theme/shared/utils/globals';
import { CertificatService } from '@core/services/tiers/certificat.service';
import { CertificatShowComponent } from '../certificat-show/certificat-show.component';

@Component({
  selector: 'app-certificat-list',
  templateUrl: './certificat-list.component.html',
  styleUrls: ['./certificat-list.component.scss']
})
export class CertificatListComponent implements OnInit {
  @Input() certificats: Certificat[];

  dtOptions: any = {};
  // userSession = Globals.user;

  constructor(
    private modalService: NgbModal,
    private certificatService: CertificatService
  ) {
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }

  show(row) {
    this.certificatService.setCertificat(row)
    this.modal(CertificatShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  print(row) {
    // this.certificatService.getPrinterShow(this.userSession.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }
}
