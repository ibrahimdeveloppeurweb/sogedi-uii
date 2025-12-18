import { Component, OnInit } from '@angular/core';
import { Carburant } from '@core/models/parc-auto/carburant';
import { CarburantService } from '@core/services/parc-auto/carburant.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CarburantAddComponent } from '../carburant-add/carburant-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-carburant-show',
  templateUrl: './carburant-show.component.html',
  styleUrls: ['./carburant-show.component.scss']
})
export class CarburantShowComponent implements OnInit {
  carburant: any;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  currentUser: any;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private tokenService: TokenStorageService,
    private carburantService: CarburantService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    this.getCarburant();
  }

  getCarburant() {
    if (this.modalRefData && this.modalRefData.carburant) {
      this.carburantService.show(this.modalRefData.carburant.uuid).subscribe((res: any) => {
        this.carburant = res.data;
      });
    }
  }

  editCarburant(carburant: Carburant) {
    this.openModal(CarburantAddComponent, 'lg', true, 'static', false, '', { edit: true, carburant: carburant });
  }

  printerCarburant(carburant: Carburant): void {
    this.carburantService.printer('SHOW', this.currentUser.uuid, carburant.uuid);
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
        this.getCarburant();
      }
    }, (reason) => {});
  }

  close() {
    this.activeModal.close('Close');
  }
}
