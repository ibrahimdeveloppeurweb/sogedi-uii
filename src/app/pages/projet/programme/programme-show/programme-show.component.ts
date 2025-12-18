import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Programme } from '@core/models/projet/programme';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GroupeProjetService } from '@core/services/projet/groupe-projet.service';
import { ProgrammeService } from '@core/services/projet/programme.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProgrammeAddComponent } from '../programme-add/programme-add.component';
import { truncated } from '@core/helpers/functions';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-programme-show',
  templateUrl: './programme-show.component.html',
  styleUrl: './programme-show.component.scss'
})
export class ProgrammeShowComponent implements OnInit {
  currentUser: any;
  projets: any[] = [];
  programme: Programme;
  truncated = truncated;
  isLoading: boolean = false;
  publicUrl = environment.publicUrl;
  theming = GlobalComponent.theming;
  active = 1;

  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private modaleService: NgbModal,
    private tokenService: TokenStorageService,
    private programmeService: ProgrammeService,
    private groupeProjetService: GroupeProjetService
  ) {
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getProgramme();
  }

  goBack() {
    this.location.back();
  }

  getProgramme() {
    this.isLoading = true;
    this.programmeService.show(this.route.snapshot.params['id']).subscribe({
      next:(res) => {
        this.isLoading = false;
        this.programme = res; 
        this.projets = this.programme.projets;
      },error:(error) => {
        Swal.fire('Opération échoué', 'Erreur lors de la récupération du programme', 'error');
        console.log("Error => ", error)
      },
    });
  }
  
  onEdit(programme: Programme) {
    this.openModal(ProgrammeAddComponent, 'md', true, 'static', false, false, '', { edit: true, programme: programme })
  }

  showGroupeProjet(projet:any) {
    this.router.navigateByUrl(`/admin/projet/groupe/show/${projet.uuid}`)
  }

  onPrinterGroupeProjet(projet:any) {
    this.groupeProjetService.printer('SHOW', this.currentUser.uuid, projet.uuid);
  }
    
  onDelete(programme: Programme) {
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
        const deletion = this.programmeService.delete(programme.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.goBack()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  onValidate(programme: Programme) {
    Swal.fire({
      title: 'Validation',
      icon:'question',
      text: 'Voulez-vous vraiment valider ce programme ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="ri-check-double-line"></i> Valider',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.programmeService.validate(programme).subscribe((res: any) => {
          if (res.status === 'success') {
            this.getProgramme();
            Swal.fire('opération reussie', 'La validation a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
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
        this.getProgramme();
      }
    }, (reason) => {});
  }

}