import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RapportTraitement } from '@core/models/alerte-zone/rapport-traitement';
import { RapportTraitementService } from '@core/services/alerte-zone/rapport-traitement.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { RapportTraitementAddComponent } from '../rapport-traitement-add/rapport-traitement-add.component';
import { AlerteZoneShowComponent } from '../../alerte-zone-show/alerte-zone-show.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-rapport-traitement-show',
  templateUrl: './rapport-traitement-show.component.html',
  styleUrls: ['./rapport-traitement-show.component.scss']
})
export class RapportTraitementShowComponent implements OnInit {
  title: string = '';
  rapport: RapportTraitement;
  breadCrumbItems: Array<{}>;
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  modalRefData: any; // For modal data
  isModal = false; // Flag to know if opened as modal
  isLoading: boolean = true;
  
  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private router: Router,
    private modalService: NgbModal,
    private uploadService: FolderUploadService,
    private rapportService: RapportTraitementService
  ) { }

  ngOnInit(): void {
    this.getRapport();
    this.getBreadCrumbItems();
  }

  goBack() {
    this.location.back();
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Alertes', active: true },
      { label: 'Rapports de traitement', active: true },
      { label: this.title, active: true }
    ];
  }

  getRapport() {
    const uuid = this.route.snapshot.params['id'];
    this.rapportService.show(uuid).subscribe((res: any) => {
      if (res) {
        this.rapport = res;
        this.title = `Détail de l'alerte ${this.rapport.alerteZone.libelle}`;
        this.filesContent = this.uploadService.onLoadFiles(this.rapport.folder)
        this.files = this.filesContent.files;
        this.inFiles = this.filesContent.inFiles;
      }
    });
  }

  onEdit() {
    this.openModal(RapportTraitementAddComponent, 'xl', true, 'static', false, false, '', {
      edit: true,
      rapport: this.rapport
    });
  }

  onPrint() {
    // Implement print functionality
    // this.rapportService.printer('SHOW', this.rapport.uuid);
    window.print();
  }

  onDelete() {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light"
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: "Voulez-vous supprimer ce rapport de traitement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.rapportService.delete(this.rapport.uuid).subscribe(
          (res: any) => {
            if (res.status === 'success') {
              Swal.fire('Supprimé!', 'Le rapport a été supprimé avec succès.', 'success');
              this.goBack();
            }
          },
          error => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
          }
        );
      }
    });
  }

  showAlerte() {
    if (this.rapport.alerteZone && this.rapport.alerteZone.uuid) {
      this.router.navigate(['/admin/alerte-zone/alertes/show', this.rapport.alerteZone.uuid]);
    }
  }

  // Utility methods for display
  getStatutBadgeClass(): string {
    if (this.rapport.probleme_resolu) {
      return 'bg-success';
    }
    return 'bg-danger';
  }

  getSuiviBadgeClass(): string {
    if (this.rapport.suivi_requis) {
      return 'bg-warning';
    }
    return 'bg-secondary';
  }

  getNoteSatisfactionStars(): string {
    if (!this.rapport.note_satisfaction) return '';
    const stars = '★'.repeat(this.rapport.note_satisfaction) + '☆'.repeat(5 - this.rapport.note_satisfaction);
    return stars;
  }

  getNoteSatisfactionClass(): string {
    if (!this.rapport.note_satisfaction) return 'text-muted';
    if (this.rapport.note_satisfaction >= 4) return 'text-success';
    if (this.rapport.note_satisfaction >= 3) return 'text-warning';
    return 'text-danger';
  }

  formatCurrency(amount: number): string {
    if (!amount) return '0 XOF';
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(amount);
  }

  hasFiles(): boolean {
    return (this.files && this.files.length > 0) || (this.inFiles && this.inFiles.length > 0);
  }

  calculateDuration(): string {
    if (!this.rapport.date_debut_traitement || !this.rapport.date_fin_traitement) {
      return this.rapport.duree_traitement || 'Non calculée';
    }

    const debut = new Date(this.rapport.date_debut_traitement);
    const fin = new Date(this.rapport.date_fin_traitement);
    const diffMs = fin.getTime() - debut.getTime();

    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) {
      return `${days} jour(s) ${hours}h ${minutes}min`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}min`;
    } else {
      return `${minutes} minute(s)`;
    }
  }

  getDelaiStatus(): { text: string, class: string } {
    if (!this.rapport.alerteZone?.date_limite || !this.rapport.date_fin_traitement) {
      return { text: 'Non défini', class: 'text-muted' };
    }

    const limite = new Date(this.rapport.alerteZone.date_limite);
    const fin = new Date(this.rapport.date_fin_traitement);

    if (fin <= limite) {
      return { text: 'Respecté', class: 'text-success' };
    } else {
      const retardMs = fin.getTime() - limite.getTime();
      const retardDays = Math.floor(retardMs / (1000 * 60 * 60 * 24));
      const retardHours = Math.floor((retardMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

      if (retardDays > 0) {
        return { text: `En retard de ${retardDays} jour(s)`, class: 'text-danger' };
      } else {
        return { text: `En retard de ${retardHours}h`, class: 'text-warning' };
      }
    }
  }

  openModal(
    content: any,
    size?: 'sm' | 'md' | 'lg' | 'xl' | string,
    centered: boolean = true,
    backdrop?: boolean | 'static',
    fullscreen?: boolean,
    scrollable?: boolean,
    windowClass?: string,
    datas?: any
  ) {
    const modalRef = this.modalService.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size,
        centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        scrollable: scrollable,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'Success' || result === 'ferme') {
        this.getRapport(); // Reload the rapport data
      }
    }, (reason) => { });
  }
}