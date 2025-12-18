import { Component, OnInit } from '@angular/core';
import { Certificat } from '@core/models/tiers/certificat';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CertificatService } from '@core/services/tiers/certificat.service';

@Component({
  selector: 'app-certificat-show',
  templateUrl: './certificat-show.component.html',
  styleUrls: ['./certificat-show.component.scss']
})
export class CertificatShowComponent implements OnInit {

  title: string = '';
  certificat: Certificat;
  inFiles: any
  files: any

  constructor(
    public modal: NgbActiveModal,
    private certificatService: CertificatService
  ) {
    this.certificat = this.certificatService.getCertificat()
    this.title = 'Détail sur le certificat de service fait'
  }

  ngOnInit() {
  }

  onClose() {
    this.modal.close();
  }
}
