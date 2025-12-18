import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Pnd } from '@core/models/projet/pnd';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { PndService } from '@core/services/projet/pnd.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PndAddComponent } from '../pnd-add/pnd-add.component';
import Swal from 'sweetalert2';
import { ProjetService } from '@core/services/projet/projet.service';
import { truncated } from '@core/helpers/functions';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-pnd-show',
  templateUrl: './pnd-show.component.html',
  styleUrl: './pnd-show.component.scss'
})
export class PndShowComponent implements OnInit {
  pnd: Pnd;
  file: any;
  currentUser: any;
  projets: any[] = [];
  truncated = truncated;
  isLoading: boolean = false;
  publicUrl = environment.publicUrl;
  theming = GlobalComponent.theming;

  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private pndService: PndService,
    private modaleService: NgbModal,
    private projetService: ProjetService,
    private tokenService: TokenStorageService,
  ) {
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getPnd();
  }

  goBack() {
    this.location.back();
  }
  
  getPnd() {
    this.isLoading = true;
    this.pndService.show(this.route.snapshot.params['id']).subscribe({
      next:(res) => {
        this.isLoading = false;
        this.pnd = res; 
        this.projets = this.pnd.projets;
      },error:(error) => {
        Swal.fire('Opération échoué', 'Erreur lors de la récupération du PND', 'error');
        console.log("Error => ", error)
      },
    });
  }
  
  onEdit(pnd: Pnd) {
    this.openModal(PndAddComponent, 'lg', true, 'static', false, false, '', { edit: true, pnd: pnd })
  }
  
  onPrint(pnd: Pnd) {
    this.pndService.printer('SHOW', this.currentUser.uuid, pnd.uuid);
  }
  
  onDelete(pnd: Pnd) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppresion",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        const deletion = this.pndService.delete(pnd.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.goBack()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });

  }

  showProjet(projet:any) {
    this.router.navigateByUrl(`/admin/projets/projet/show/${projet.uuid}`)
  }

  onPrintProjet(projet:any) {
    this.projetService.printer('SHOW', this.currentUser.uuid, projet.uuid);
  }
  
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
        this.getPnd();
      }
    }, (reason) => {});
  }

}