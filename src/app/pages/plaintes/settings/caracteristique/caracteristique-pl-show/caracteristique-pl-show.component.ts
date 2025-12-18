import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@theme/shared/utils/globals';
import { CaracteristiquePlainte } from '@core/models/plainte/caracteristique-plainte';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CaracteristiquePlainteService } from '@core/services/plainte/caracteristique-plainte.service';
import { CaracteristiquePlAddComponent } from '../caracteristique-pl-add/caracteristique-pl-add.component';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-caracteristique-pl-show',
  templateUrl: './caracteristique-pl-show.component.html',
  styleUrls: ['./caracteristique-pl-show.component.scss']
})
export class CaracteristiquePlShowComponent implements OnInit {

  title = '';
  @Input() modalRefData: any;
  @Input() caracteristique: CaracteristiquePlainte;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  // userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private caracteristiqueService: CaracteristiquePlainteService
  ) {
    // this.caracteristique= this.catgorieService.getCaracteristique()
    // this.title = "Détails de la caracteristique de plaintes" + this.caracteristique.libelle
  }

  ngOnInit(): void {
    this.getCaracteristique();
  }

  getCaracteristique(){
    this.caracteristiqueService.show(this.modalRefData.caracteristique.uuid).subscribe((res: any) => {
      this.caracteristique = res.data;
      console.log("data etape",this.caracteristique);
    });
  }
  
  edit(caracteristique:CaracteristiquePlainte) {
    this.openModal(CaracteristiquePlAddComponent, 'md', true, 'static', false, '', { edit: true, caracteristique: caracteristique });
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
        this.getCaracteristique();
      }
    }, (reason) => {});
  }
}
