import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CategorieAddComponent } from '../categorie-add/categorie-add.component';
import { Categorie } from '@core/models/rh/categorie';
import { Globals } from '@core/helpers/globals';
import { CategorieRhService } from '@core/services/rh/categorie.service';

@Component({
  selector: 'app-categorie-show',
  templateUrl: './categorie-show.component.html',
  styleUrls: ['./categorie-show.component.scss']
})
export class CategorieShowComponent implements OnInit {
  title = '';
  categorie: Categorie;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private categorieService: CategorieRhService
  ) {
    this.categorie= this.categorieService.getCategorie()
    this.title = "Détails de la catégorie " + this.categorie.libelle
  }

  ngOnInit(): void {
  }

  edit(row) {
    this.modalService.dismissAll();
    this.categorieService.setCategorie(row);
    this.categorieService.edit = true;
    this.modal(CategorieAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printer(row): void {
    this.categorieService.printer('SHOW', this.userSession.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {
    });
  }
}
