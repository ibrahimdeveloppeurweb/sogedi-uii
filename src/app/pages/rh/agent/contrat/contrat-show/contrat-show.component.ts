import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { ContratAddComponent } from '../contrat-add/contrat-add.component';
import { NgxPermissionsService } from 'ngx-permissions';
import { ContratService } from '@core/services/rh/contrat.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DIRECTION } from '@core/helpers/functions';
import { Contrat } from '@core/models/rh/contrat';
import { ActivatedRoute } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-contrat-show',
  templateUrl: './contrat-show.component.html',
  styleUrl: './contrat-show.component.scss'
})
export class ContratShowComponent implements OnInit {
  @Input() modalRefData: any;

  title: string = '';
  contrat: Contrat;
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  direction = DIRECTION;
  userSession: any;
   piecesJustificatives = [
    {label: 'Carte d\'identité (CNI)'},
    {label: 'Extrait de naissance'},
    {label: 'Diplôme légalisé'},
    {label: 'Contrat signé'},
  ];
  currentUser: any;
  constructor(
    public modalNg: NgbActiveModal,
    private route: ActivatedRoute,
    private modaleService: NgbModal,
    private contratService: ContratService,
    private uploadService: FolderUploadService,
    private tokenService: TokenStorageService
    
  ) {
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.contrat = this.modalRefData?.contrat;
    if (!this.contrat) {
      this.modalNg.dismiss(); 
      return;
    }
    const user = this.contrat.agent?.nom ?? '';
    this.title = 'Détail du contrat de ' + user;
    const filesContent = this.uploadService.onLoadFiles(this.contrat.folder);
    this.files = filesContent.files;
    this.inFiles = filesContent.inFiles;
  }


  onClose() {
    this.modalNg.close();
  }
  edit(item) {
    this.openModal(ContratAddComponent, 'xl', true, 'static', false, false, '', { edit: true, contrat: item });
  }
  printerContrat(contrat: Contrat) {
    this.contratService.printer("SHOW", this.currentUser.uuid, contrat?.uuid);
  }
  delete(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.contratService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  // printContrat(row) {
  //   this.contratService.printer('SHOW', this.uuid, row.uuid);
  // }
   openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modaleService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.modalNg.close('Success');
      }
    }, (reason) => {});
  }
}

