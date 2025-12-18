import { ActivatedRoute, Router } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AttachementProjet, OldAttachement } from '@core/models/projet/attachement-projet';
import { AttachementAddComponent } from '../attachement-add/attachement-add.component';
import { AttachementProjetService } from '@core/services/projet/attachement-projet.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { SousProjet } from '@core/models/projet/sous-projet';
import { Projet } from '@core/models/projet/projet';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-attachement-list',
  templateUrl: './attachement-list.component.html',
  styleUrl: './attachement-list.component.scss'
})
export class AttachementListComponent {
   @Input() projet: Projet;
    @Input() isChild: boolean = false;
    @Output() reload = new EventEmitter<void>();
    @Input() attachements: AttachementProjet[] = [];
    @Input() sousProjet: SousProjet;
    currentUser= Globals.user;
    isLoading: boolean = false;
    breadCrumbItems!: Array<{}>;
    theming = GlobalComponent.theming;
    publicUrl = environment.publicUrl;
    selectedRowKeys: any[] = [];
    selectedRowsData: any[] = [];

    constructor(
      public router: Router,
      private modalService: NgbModal,
      private emitter: EmitterService,
      private projetService: ProjetService,
      private route: ActivatedRoute,
      private attachementService: AttachementProjetService

    ) {}
    ngOnInit(): void {
     this.getAttachement();    
    }
  getAttachement(){
    this.isLoading = true;
    this.attachementService.index(this.route.snapshot.params['id'], null).subscribe(res => {
      this.attachements = res;
      console.log(this.attachements);
    });

  }
  show(row) {
    this.attachementService.setAttachement(row);
    this.router.navigate(['/admin/projet/attachement/show/' + row.uuid]);
  }
  edit(row) {
    this.attachementService.edit = true;
    this.attachementService.setAttachement(row);
    this.router.navigate(['/admin/projet/attachement/new/' + row.uuid]);
  }
  print(groupe, type?) {
    this.attachementService.printer('SHOW', this.currentUser.uuid, groupe.uuid, type, groupe.uuid);
  }

  generer(row) {
    if(row.decompte == null ) {
      let title = 'Êtes-vous sur de vouloir générer le décompte ?'
      Swal.fire({
        title: '',
        text: title,
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
        confirmButtonColor: '#1bc943',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          const data = { uuid: row.uuid };
          this.attachementService.generate(data).subscribe((res: any) => {
            if (res.status === 'success') {
              Swal.fire('', 'La génération a été éffectuée avec succès !', 'success');
              this.getAttachement()
            }
          });
        }
      });
    }else {
      Swal.fire('', 'Un décompte a déjà été généré pour cet attachement.!', 'info');
    }

  }
  sendToValidate(row) {
    let title = 'Êtes-vous sur d\'envoyer cet attachement en validation ?'
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        const data = { uuid: row.uuid };
        this.attachementService.sendToValidate(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'L\'attachement a été envoyé en validation avec succès !', 'success');
            this.attachementService.index(this.route.snapshot.params['id'], null).subscribe(res => { this.attachements = res }, error => { });
          }
        });
      }
    });
  }
  delete(groupe) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enregistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.attachementService.delete(groupe.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.attachements.findIndex((x) => {
              return x.uuid === groupe.uuid;
            });
            if (index !== -1) {
              this.attachements.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  
  onAdd(row) {
    this.modalService.dismissAll();
    this.projetService.setProjet(this.projet);

    this.attachementService.edit = false;
    this.attachementService.setAttachement(null);
    if (this.projet.nouveau == "NON") {
      this.modal(AttachementAddComponent, "modal-basic-title", "xl", true, "static");
    } else {
      this.router.navigate(["/admin/projet/attachement/new/" + row.uuid]);
    }
  }
  
    handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData; 
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

}
