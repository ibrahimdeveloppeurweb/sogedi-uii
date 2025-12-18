import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Marque } from '@core/models/parc-auto/marque';
import { MarqueService } from '@core/services/parc-auto/marque.service';
import { MarqueAddComponent } from '@pages/parametre/parc-auto/marque/marque-add/marque-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-marque-show',
  templateUrl: './marque-show.component.html',
  styleUrls: ['./marque-show.component.scss']
})
export class MarqueShowComponent implements OnInit {

  title = 'Marque';
  marque: Marque;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  currentUser: any;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private marqueService: MarqueService,
    private tokenService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    this.getMarque();
  }

  getMarque() {
      this.marqueService.show(this.marqueService.marque.uuid).subscribe((res: any) => {
        this.marque = res.data;
        this.title = "Détails de la marque " + this.marque.libelle
      });
  }

  editMarque(marque: Marque) {
    this.marqueService.edit = true;
    this.openModal(MarqueAddComponent, "md", true, "static");  }

  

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
        this.getMarque();
      }
    }, (reason) => {});
  }
}
