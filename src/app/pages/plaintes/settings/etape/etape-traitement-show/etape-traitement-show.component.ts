import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@theme/shared/utils/globals';
import { EtapeTraitement } from '@core/models/plainte/etape-traitement';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EtapeTraitementService } from '@core/services/plainte/etape-traitement.service';
import { EtapeTraitementAddComponent } from '../etape-traitement-add/etape-traitement-add.component';
import { GlobalComponent } from 'src/app/global-component';
import { ProcessTraitementAddComponent } from '../../process/process-traitement-add/process-traitement-add.component';

@Component({
  selector: 'app-etape-traitement-show',
  templateUrl: './etape-traitement-show.component.html',
  styleUrls: ['./etape-traitement-show.component.scss']
})
export class EtapeTraitementShowComponent implements OnInit {

  title = '';
  @Input() modalRefData: any;
  @Input() etape: EtapeTraitement;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  // userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private etapeService: EtapeTraitementService
  ) {
    // this.etape= this.etapeService.getEtape()
    this.title = "Détails etape de traitements"
  }

  ngOnInit(): void {
    this.getEtape();
  }

  getEtape(){
    this.etapeService.show(this.modalRefData.etape.uuid).subscribe((res: any) => {
      this.etape = res.data;
      console.log("data etape",this.etape);
    });
  }

  edit(etape:EtapeTraitement) {
    this.openModal(ProcessTraitementAddComponent, 'lg', true, 'static', false, '', { edit: true, etape: etape });
  }

  printer(row): void {
    // this.etapeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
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
        this.getEtape();
      }
    }, (reason) => {});
  }
}
