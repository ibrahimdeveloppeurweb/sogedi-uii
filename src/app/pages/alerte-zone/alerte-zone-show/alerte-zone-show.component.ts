import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AlerteZone } from '@core/models/alerte-zone/alerte-zone';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlerteZoneAddComponent } from '../alerte-zone-add/alerte-zone-add.component';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { AlerteZoneService } from '@core/services/alerte-zone/alerte-zone.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AlerteZoneAssignAgentComponent } from '../alerte-zone-assign-agent/alerte-zone-assign-agent.component';

@Component({
  selector: 'app-alerte-zone-show',
  templateUrl: './alerte-zone-show.component.html',
  styleUrls: ['./alerte-zone-show.component.scss']
})
export class AlerteZoneShowComponent implements OnInit {
  title: string = '';
  alerteZone: AlerteZone;
  breadCrumbItems: Array<{}>;
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  isLoading: boolean = true;

  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private router: Router,
    private modalService: NgbModal,
    private uploadService: FolderUploadService,
    private alerteZoneService: AlerteZoneService
  ) { }

  ngOnInit(): void {
    this.getAlerteZone();
    this.getBreadCrumbItems();
  }

  goBack() {
    this.location.back();
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Alertes', active: true },
      { label: 'Alertes Zones', active: true }
    ];
  }

  getAlerteZone() {
    const uuid = this.route.snapshot.params['id'];

    this.alerteZoneService.show(uuid).subscribe((res: any) => {
      if (res) {
        this.alerteZone = res.data;
        this.title = `Détail de l'alerte ${this.alerteZone.libelle}`;
        this.filesContent = this.uploadService.onLoadFiles(this.alerteZone.folder)
        this.files = this.filesContent.files;
        this.inFiles = this.filesContent.inFiles;
        this.isLoading = false;
      }
    });
  }

  onEdit(alerteZone: AlerteZone) {
    this.alerteZoneService.setAlerteZone(alerteZone);
    this.alerteZoneService.setEdit(true);
    this.openModal(AlerteZoneAddComponent, 'xl', true, 'static', false, false, '', {
      edit: true,
      alerteZone: alerteZone
    });
  }

  onAssign() {
    const modalRef = this.modalService.open(AlerteZoneAssignAgentComponent, { centered: true });
    modalRef.componentInstance.alerte = this.alerteZone;
  }

  onPrint(alerteZone: AlerteZone) {
    this.alerteZoneService.printer('SHOW', alerteZone.uuid);
  }

  onDelete(alerteZone: AlerteZone) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light"
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: "Voulez-vous supprimer cette alerte ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.alerteZoneService.delete(alerteZone.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            this.goBack();
          }
        });
      }
    });
  }

  getNiveauGraviteClass(niveau: string): string {
    switch (niveau) {
      case 'Mineur': return 'bg-success';
      case 'Modéré': return 'bg-warning';
      case 'Grave': return 'bg-orange';
      case 'Critique': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  getEtatClass(etat: string): string {
    switch (etat) {
      case 'En cours': return 'bg-primary';
      case 'En attente': return 'bg-secondary';
      case 'Traité': return 'bg-success';
      default: return 'bg-light';
    }
  }

  /**
 * Get CSS class for priority badge
 */
  getPrioriteClass(priorite: string): string {
    switch (priorite?.toUpperCase()) {
      case 'Urgente':
        return 'bg-danger';
      case 'Haute':
        return 'bg-warning';
      case 'Normal':
        return 'bg-success';
      default:
        return 'bg-secondary';
    }
  }

  /**
   * Get CSS class for date limite status
   */
  getDateLimiteClass(dateLimite: string): string {
    if (!dateLimite) return 'badge-secondary';

    const now = new Date();
    const limite = new Date(dateLimite);
    const diffDays = Math.ceil((limite.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'badge-danger'; // Expired
    if (diffDays <= 1) return 'badge-warning'; // Due soon
    if (diffDays <= 7) return 'badge-info'; // Due this week
    return 'badge-success'; // On time
  }

  /**
   * Get date limite status text
   */
  getDateLimiteStatus(dateLimite: string): string {
    if (!dateLimite) return 'Non définie';

    const now = new Date();
    const limite = new Date(dateLimite);
    const diffDays = Math.ceil((limite.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'Expiré';
    if (diffDays === 0) return 'Aujourd\'hui';
    if (diffDays === 1) return 'Demain';
    if (diffDays <= 7) return `Dans ${diffDays} jours`;
    return 'À temps';
  }

  /**
   * Calculate assignment duration
   */
  getAssignmentDuration(dateAssignation: string): string {
    if (!dateAssignation) return 'Non assigné';

    const now = new Date();
    const assignation = new Date(dateAssignation);
    const diffMs = now.getTime() - assignation.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (diffDays === 0) {
      return diffHours === 0 ? 'Moins d\'une heure' : `${diffHours} heure${diffHours > 1 ? 's' : ''}`;
    }

    return `${diffDays} jour${diffDays > 1 ? 's' : ''}`;
  }

  showRapport() {
    if (this.alerteZone.rapport_traitement && this.alerteZone.rapport_traitement.uuid) {
      this.router.navigate(['/admin/alerte-zone/alertes/rapport', this.alerteZone.rapport_traitement.uuid]);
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
      if (result === 'Success') {
        this.getAlerteZone();
      }
    }, (reason) => { });
  }
}
