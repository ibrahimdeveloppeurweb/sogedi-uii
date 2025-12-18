import { Component, OnInit } from '@angular/core';
import { CategorieReparation } from '@core/models/parc-auto/categorie-reparation';
import { CategorieReparationService } from '@core/services/parc-auto/categorie-reparation.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CategorieReparationAddComponent } from '../categorie-reparation-add/categorie-reparation-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-categorie-reparation-show',
  templateUrl: './categorie-reparation-show.component.html',
  styleUrls: ['./categorie-reparation-show.component.scss']
})
export class CategorieReparationShowComponent implements OnInit {
  categorieReparation: any;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  currentUser: any;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private categorieReparationService: CategorieReparationService,
    private tokenStorageService: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.tokenStorageService.getDataToken();
    this.getCategorieReparation();
  }

  getCategorieReparation() {
    if (this.modalRefData && this.modalRefData.categorieReparation) {
      this.categorieReparationService.show(this.modalRefData.categorieReparation.uuid).subscribe((res: any) => {
        this.categorieReparation = res.data;
      });
    }
  }

  editCategorieReparation(categorieReparation: CategorieReparation) {
    this.openModal(CategorieReparationAddComponent, 'lg', true, 'static', false, '', { edit: true, categorieReparation: categorieReparation });
  }

  printerCategorieReparation(categorieReparation: CategorieReparation): void {
    this.categorieReparationService.printer('SHOW', this.currentUser.uuid, categorieReparation.uuid);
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
        this.getCategorieReparation();
      }
    }, (reason) => {});
  }

  close() {
    this.activeModal.close('Close');
  }
}
