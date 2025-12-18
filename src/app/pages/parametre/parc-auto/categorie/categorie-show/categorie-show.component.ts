import { Component, OnInit } from '@angular/core';
import { Categorie } from '@core/models/parc-auto/categorie';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CategorieService } from '@core/services/parc-auto/categorie.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { CategorieAddComponent } from '@pages/parametre/parc-auto/categorie/categorie-add/categorie-add.component';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-categorie-show',
  templateUrl: './categorie-show.component.html',
  styleUrls: ['./categorie-show.component.scss']
})
export class CategorieShowComponent implements OnInit {

  title = 'Catégorie';
  categorie: Categorie;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  currentUser: any;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private categorieService: CategorieService,
    private tokenStorageService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.currentUser = this.tokenStorageService.getDataToken();
    this.getCategorie();
  }

  getCategorie() {
    if (this.modalRefData && this.modalRefData.categorie) {
      this.categorieService.show(this.modalRefData.categorie.uuid).subscribe((res: any) => {
        this.categorie = res.data;
      });
    }
  }

  editCategorie(categorie: Categorie) {
    this.openModal(CategorieAddComponent, 'lg', true, 'static', false, '', { edit: true, categorie: categorie });
  }

  printerCategorie(categorie: Categorie) {
    this.categorieService.printer('FICHE', this.currentUser.uuid, categorie.uuid);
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
        this.getCategorie();
      }
    }, (reason) => {
    });
  }
}
