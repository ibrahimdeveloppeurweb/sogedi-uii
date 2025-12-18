import { Component, OnInit } from '@angular/core';
import { Modele } from '@core/models/parc-auto/modele';
import { ModeleService } from '@core/services/parc-auto/modele.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModeleAddComponent } from '../modele-add/modele-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-modele-show',
  templateUrl: './modele-show.component.html',
  styleUrls: ['./modele-show.component.scss']
})
export class ModeleShowComponent implements OnInit {
  modele: any;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  currentUser: any;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private modeleService: ModeleService,
    private tokenService: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    this.getModele();
  }

  getModele() {
    if (this.modalRefData && this.modalRefData.modele) {
      this.modeleService.show(this.modalRefData.modele.uuid).subscribe((res: any) => {
        this.modele = res.data;
      });
    }
  }

  editModele(modele: Modele) {
    this.openModal(ModeleAddComponent, 'lg', true, 'static', false, '', { edit: true, modele: modele });
  }

  printerModele(modele: Modele): void {
    this.modeleService.printer('SHOW', this.currentUser.uuid, modele.uuid);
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
        this.getModele();
      }
    }, (reason) => {});
  }

  close() {
    this.activeModal.close('Close');
  }
}
