import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@theme/shared/utils/globals';
import { CategoriePlainte } from '@core/models/plainte/categorie-plainte';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CategoriePlAddComponent } from '../categorie-pl-add/categorie-pl-add.component';
import { CategoriePlainteService } from '@core/services/plainte/categorie-plainte.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-categorie-pl-show',
  templateUrl: './categorie-pl-show.component.html',
  styleUrls: ['./categorie-pl-show.component.scss']
})
export class CategoriePlShowComponent implements OnInit {

  title = '';
  @Input() modalRefData: any;
  toast = GlobalComponent.Toast;
  @Input() categorie: CategoriePlainte;
  validation = GlobalComponent.validation;
  // userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private catgorieService: CategoriePlainteService
  ) {
    // this.categorie= this.catgorieService.getCategorie()
    // this.title = "Détails de la categorie de plaintes" + this.categorie.libelle
  }

  ngOnInit(): void {
    this.getCategorie();
  }

  getCategorie(){
    this.catgorieService.show(this.modalRefData.categorie.uuid).subscribe((res: any) => {
      this.categorie = res.data;
      console.log("data etape",this.categorie);
    });
  }

  edit(categorie: CategoriePlainte) {
    this.openModal(CategoriePlAddComponent, 'lg', true, 'static', false, '', { edit: true, categorie : categorie });
  }

  printer(row): void {
    // this.catgorieService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  openModal(content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, centered:boolean=true, backdrop?:boolean | 'static', fullscreen?:boolean, windowClass?:string,  datas?: any) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    console.log(datas);
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getCategorie();
      }
    }, (reason) => {});
  }
}
