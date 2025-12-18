import { Component, OnInit } from '@angular/core';
import { Serie } from '@core/models/parc-auto/serie';
import { SerieService } from '@core/services/parc-auto/serie.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SerieAddComponent } from '@pages/parametre/parc-auto/serie/serie-add/serie-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-serie-show',
  templateUrl: './serie-show.component.html',
  styleUrls: ['./serie-show.component.scss']
})
export class SerieShowComponent implements OnInit {
  title = 'Série';
  serie: Serie;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  currentUser: any;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private serieService: SerieService,
    private tokenService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    this.getSerie();
  }

  getSerie() {
    if (this.modalRefData && this.modalRefData.serie) {
      this.serieService.show(this.modalRefData.serie.uuid).subscribe((res: any) => {
        this.serie = res.data;
      });
    }
  }

  editSerie(serie: Serie) {
    this.openModal(SerieAddComponent, 'lg', true, 'static', false, '', { edit: true, serie: serie });
  }

  printerSerie(serie: Serie) {
    this.serieService.printer('FICHE', this.currentUser.uuid, serie.uuid);
  }

  close() {
    this.activeModal.close();
  }

  openModal(content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, centered: boolean = true, backdrop?: boolean | 'static', fullscreen?: boolean, windowClass?: string, datas?: any) {
    const modalRef = this.modalService?.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size,
        centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'Success') {
        // Rafraîchir les données si nécessaire
        this.getSerie();
      }
    }, (reason) => {
    });
  }
}
