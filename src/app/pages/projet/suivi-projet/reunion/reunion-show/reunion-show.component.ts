import { Component, OnInit } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ReunionChantier } from '@core/models/projet/reunion-chantier';
import { ReunionChantierService } from '@core/services/projet/reunion-chantier.service';
import { ReunionAddComponent } from '../reunion-add/reunion-add.component';
import Swal from 'sweetalert2';
import { PvReunionAddComponent } from '../pv/pv-reunion-add/pv-reunion-add.component';

@Component({
  selector: 'app-reunion-show',
  templateUrl: './reunion-show.component.html',
  styleUrl: './reunion-show.component.scss'
})
export class ReunionShowComponent implements OnInit {
  loading: boolean = false;
  reunion: ReunionChantier;
  modalRefData = { reunion: null }
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private reunionService: ReunionChantierService,
  ) {}

  ngOnInit(): void {
    this.reunion = this.modalRefData?.reunion ?? null;
  }
  
  onEdit(reunion: ReunionChantier) {
    this.openModal(ReunionAddComponent, 'xl', true, 'static', false, false, 'reunion-modal', { reunion: reunion, projet: reunion.projet, edit: true });
  }
  
  onPrint(reunion: ReunionChantier) {
    Swal.fire('Impression', 'Foctionnalité en cours dévéloppement', 'info')
  }
    
  onStart(reunion: ReunionChantier) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-primary me-2",
        cancelButton: "btn btn-light"
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: 'Démarrage de la réunion',
      html: `
      <h5>Voulez-vous démarrer cette réunion ?</h5>
      <p>Vous avez la possibilité de créer le procès-verbal pour cette réunion au démarrage.</p>
      `,
      icon: 'info',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: '<i class="ion-md-close"></i> Démarrer mais créer plus tard',
      confirmButtonText: '<i class="ion-md-checkmark"></i> Démarrer et Créer maintenant',
      confirmButtonColor: '#1bc943',
    }).then((result: any) => {
      const data = { status: 'EN COURS', uuid: reunion.uuid, motifAnnulation: null };
      const formData = new FormData();
      formData.append('data', JSON.stringify(data));

      if (result.isConfirmed) {
        this.reunionService.changeStatus(formData).subscribe((res: any) => {
          if (res.status === 'success') {
            this.onGeneratePv(reunion);
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        // L’utilisateur veut créer le PV plus tard
        this.reunionService.changeStatus(formData).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire(
              'Création retardée',
              "Vous devez créer un procès-verbal pour une réunion liée à cette réunion.",
              'info'
            );
            this.reunion = res.data;
          }
        });
      } else if (result.dismiss === Swal.DismissReason.backdrop || result.dismiss === Swal.DismissReason.close) {
      } else {
        
      }
    });
  }

  onCancel(reunion: ReunionChantier) {
    let response: any;
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger me-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: 'Motif d\'annulation',
      input: 'textarea',
      inputAttributes: {
        autocapitalize: 'off',
        placeholder: "Veuillez préciser le motif d'annulation"
      },
      showCancelButton: true,
      cancelButtonText: '<i class="ion-md-close"></i> Quitter',
      confirmButtonText: '<i class="ion-md-checkmark"></i> Annuler la réunion',
      confirmButtonColor: '#dc3545',
      showLoaderOnConfirm: true,
      preConfirm: (motif) => {
        if (!motif || motif.trim() === '') {
          Swal.showValidationMessage('Le motif d’annulation est obligatoire.');
          return false; // empêcher la validation
        }

        const data = { status: 'ANNULE', uuid: reunion.uuid, motifAnnulation: motif.trim() };
        const formData = new FormData();
        formData.append('data', JSON.stringify(data));

        // Retourne une promesse pour que Swal attende la fin
        return this.reunionService.changeStatus(formData).toPromise().then((res: any) => {
          if (res.status !== 'success') {
            throw new Error('Une erreur est survenue lors de l’annulation.');
          }
          response = res
          return res;
        }).catch((error) => {
          Swal.showValidationMessage(`Erreur: ${error.message || 'Impossible d’annuler la réunion.'}`);
        });
      },
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire('Opération réussie', 'L’annulation a été effectuée avec succès !', 'success');
        this.reunion = response.data;
      } else if (result.dismiss === Swal.DismissReason.cancel) {

      }
    });
  }
  
  onStop(reunion: ReunionChantier) {
    const currentDate = new Date();
    const dateF = new Date(reunion.dateF);
    const isPastEndDate = currentDate.getTime() > dateF.getTime();

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-primary me-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });

    // Configuration dynamique du modal
    const swalOptions: any = {
      title: 'Arrêter',
      text: isPastEndDate ? "Cette réunion est loin d'être terminée, êtes-vous sûr de vouloir l'arrêter ?"  : "Fin de la réunion.",
      icon: isPastEndDate ? 'info' : 'success',
      confirmButtonText: 'Arrêter la réunion',
      confirmButtonColor: '#1bc943',
      showCancelButton: isPastEndDate, // Pas de bouton Annuler si la réunion est terminée
      cancelButtonText: '<i class="ri-close-line align-bottom"></i> Annuler'
    };

    swalWithBootstrapButtons.fire(swalOptions).then((result) => {
      if (result.isConfirmed) {
        const data = { status: 'TERMINE', uuid: reunion.uuid, motifAnnulation: null };
        const formData = new FormData();
        formData.append('data', JSON.stringify(data));

        // Affiche un loader pendant l'appel API
        Swal.fire({
          title: 'Traitement en cours...',
          text: 'Veuillez patienter.',
          allowOutsideClick: false,
          allowEscapeKey: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        this.reunionService.changeStatus(formData).subscribe({
          next: (res: any) => {
            Swal.close(); // Fermer le loader
            if (res.status === 'success') {
              Swal.fire('Opération réussie','Réunion arrêtée avec succès. Merci et à la prochaine !','success');
              this.reunion = res.data;
            } else {
              Swal.fire('Erreur','Impossible d’arrêter la réunion. Veuillez réessayer.','error');
            }
          },
          error: (err) => {
            Swal.close();
            Swal.fire('Erreur serveur','Une erreur est survenue lors de la communication avec le serveur.','error');
            console.error(err);
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {

      } else if (result.dismiss === Swal.DismissReason.backdrop || result.dismiss === Swal.DismissReason.close) {

      }
    });
  }
  
  onGeneratePv(reunion: ReunionChantier) {
    this.openModal(PvReunionAddComponent, 'xl', true, 'static', false, false, 'reunion-modal', { reunion: reunion, projet: reunion?.projet });
  }
  
  onDelete(reunion: ReunionChantier) {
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
        this.reunionService.delete(reunion.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.close('Succcess')
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  close(action?) {
    this.activeModal.close(action);
  }
  
  openModal(content:any, size?:string, centered?:boolean, backdrop?:boolean|'static', fullscreen?:boolean, scrollable?:boolean, windowClass?:string, datas?:any) {
    const modalRef = this.modalService?.open(
      content, 
      {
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
      if (result && typeof result === 'object' && !Array.isArray(result)) {
        if (result.type === 'Success') {
          this.reunion = result.data
        }
      } else {
        return
      }
    }, (reason) => {});
  }
}