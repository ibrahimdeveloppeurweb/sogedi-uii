
import Swal from 'sweetalert2';
import { Location } from '@angular/common';
import { environment } from '@env/environment';
import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Absence } from '@core/models/rh/absence';
import { NgxPermissionsService } from 'ngx-permissions';
import { NgbModal, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { DocViewerComponent } from '@shared/components/files/doc-viewer/doc-viewer.component';
import { AttestationService } from '@core/services/rh/attestation.service';
import { AttestationAddComponent } from '../attestation-add/attestation-add.component';
import { Attestation } from '@core/models/rh/attestation';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import moment from 'moment';

@Component({
  selector: 'app-attestation-show',
  templateUrl: './attestation-show.component.html',
  styleUrl: './attestation-show.component.scss'
})
export class AttestationShowComponent implements OnInit {
  attestation: Attestation;
  currentUser: any;
  attestationUuid: string;
  isLoading: boolean = false;
  initialItineraries: any[] = [];
  publicUrl = environment.publicUrl;
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private offcanvasService: NgbOffcanvas,
    private attestationService: AttestationService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private uploadService: FolderUploadService

  ) {
    this.attestationUuid = this.route.snapshot.params['id'];
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getAbsenceData();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
  }

  goBack() {
    this.location.back();
  }

  getAbsenceData() {
    this.isLoading = true;
    this.attestationService.show(this.attestationUuid).subscribe({
      next: (attestation) => {
        this.isLoading = false;
        this.attestation = attestation;
        const filesContent = this.uploadService.onLoadFiles(this.attestation.folder);
        this.files = filesContent.files;
        this.inFiles = filesContent.inFiles;

      }, error: (error) => {
        this.isLoading = false;
        console.log("Erreur => ", error)
        Swal.fire("Opération échouée", "Une erreur s'est produite lors de la récuperation de l'abbsence", "error")
      },
    })

  }



  editAttestation(attestation: Attestation) {
    this.attestationService.setAttestation(attestation);
    this.attestationService.edit = true;
    this.openModal(AttestationAddComponent, 'xl', true, 'static');
  }

  printerAttestation(attestation: Attestation) {
    this.attestationService.printer('SHOW', this.currentUser.uuid, attestation.uuid);
  }

  printerAutorisation(attestation: Attestation): void {
    this.attestationService.printer('AUTORISATION', this.currentUser.uuid, attestation.uuid);
  }

  deleteAbsence(attestation: Attestation) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.attestationService.delete(attestation.uuid).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
              this.goBack();
            }
          }, error: (error) => {
            Swal.fire('Opération échouée', 'Erreur lors de la suppression de l\'absence !', 'error');
            console.error("Erreur => ", error)
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
  }

  getFileIcon(file: any): string {
    const extension = this.getFileExtension(file.fullPath);

    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.tif', '.svg'];
    if (imageExtensions.includes(extension)) {
      return `${this.publicUrl}/${file.fullPath}`;
    }
    const iconMap: Record<string, string> = {
      '.txt': 'assets/icons/file-txt.svg',
      '.rtf': 'assets/icons/file-undefind.svg',
      '.xml': 'assets/icons/file-undefind.svg',
      '.pdf': 'assets/icons/file-pdf.svg',
      '.doc': 'assets/icons/file-word.svg',
      '.docx': 'assets/icons/file-word.svg',
      '.xls': 'assets/icons/file-excel.svg',
      '.xlsx': 'assets/icons/file-excel.svg',
      '.svg': 'assets/icons/file-image.svg'
    };
    return iconMap[extension] || 'assets/icons/file-undefind.svg';
  }

  getFileExtension(filename: string): string {
    return filename?.substring(filename.lastIndexOf('.')).toLowerCase();
  }

  onViewFile(file: any) {
    const modalRef = this.offcanvasService.open(DocViewerComponent, { animation: true, position: 'end', panelClass: 'wide-offcanvas' });
    modalRef.componentInstance.modalRefData = { data: file };
  }

  getAvatarImage(data: any) {
    return data?.fullPath ? `${this.publicUrl}/${data?.fullPath}` : 'assets/images/avatars/avatar.png';
  }



  openModal(
    content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string,
    centered: boolean = true,
    backdrop?: boolean | 'static',
    fullscreen?: boolean,
    scrollable?: boolean,
    windowClass?: string,
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size, centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        scrollable: scrollable,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'new') {
      }
    }, (reason) => { });
  }

  /**
 * Obtenir la classe CSS pour le numéro d'étape de validation
 */
  getValidationStepClass(item: any, currentLevel: number): string {

    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'bg-success';
    }

    // Si l'étape est rejetée
    if (item?.etat === 'REJETE') {
      return 'bg-danger';
    }

    // Si c'est l'étape courante (en attente)
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'bg-warning';
    }

    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
      return 'bg-primary';
    }

    // Cas par défaut
    // return 'bg-secondary';
    return 'bg-primary';
  }

  /**
   * Obtenir la classe CSS pour le badge de validation
   */
  getValidationBadgeClass(item: any, currentLevel: number): string {
    
    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'bg-success-subtle text-success';
    }

    // Si l'étape est rejetée
    if (item?.etat === 'REJETE') {
      return 'bg-danger-subtle text-danger';
    }

    // Si c'est l'étape courante (en attente)
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'bg-warning-subtle text-warning';
    }

    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
      return 'bg-primary-subtle text-primary';
    }

    // Cas par défaut
    // return 'bg-secondary-subtle text-secondary';
    return 'bg-primary-subtle text-primary';
  }

  /**
   * Obtenir le statut d'affichage pour la validation
   */
  getValidationStatus(item: any, currentLevel: number): string {
    // Si l'étape est validée ou rejetée, afficher l'état réel
    if (item?.etat === 'VALIDE' || item?.etat === 'REJETE') {
      return item.etat;
    }

    // Si c'est l'étape courante
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'EN COURS';
    }

    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || !item?.etat) {
      return 'EN ATTENTE';
    }

    // Cas par défaut
    return item?.etat || 'EN ATTENTE';
  }


  /**
   * Obtenir la classe CSS pour la ligne de connexion
   */
  getConnectionLineClass(item: any, currentLevel: number): string {
    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'line-success';
    }

    // Si c'est l'étape courante
    if (item?.niveau === currentLevel) {
      return 'line-current';
    }

    // Cas par défaut
    return 'line-muted';
  }

  getValidationSteps(): any[] {
    return this.attestation.validation?.optionValidations || [];
  }


  /**
   * Calculer la différence de temps depuis une date (temps réel)
   */
  getTimeDifference(date: string | Date): string {
    if (!date) return '';

    const startDate = moment(date);
    const now = moment();
    const diff = moment.duration(now.diff(startDate));

    const days = Math.floor(diff.asDays());
    const hours = diff.hours();
    const minutes = diff.minutes();
    const seconds = diff.seconds();

    let result = '';

    if (days > 0) {
      result += days === 1 ? '1 jour, ' : `${days} jours, `;
    }

    if (hours > 0) {
      result += `${hours} heure${hours > 1 ? 's' : ''}, `;
    }

    if (minutes > 0) {
      result += `${minutes} minute${minutes > 1 ? 's' : ''}, `;
    }

    if (seconds > 0 && days === 0 && hours === 0) {
      result += `${seconds} seconde${seconds > 1 ? 's' : ''}`;
    }

    return result.replace(/, $/, '') || '0 seconde';
  }

  /**
   * Calculer la différence de temps entre deux dates (statique)
   */
  getTimeDifferenceTwoDate(startDate: string | Date, endDate: string | Date): string {
    if (!startDate || !endDate) return '';

    const dateD = moment(startDate);
    const dateF = moment(endDate);
    const diff = moment.duration(dateF.diff(dateD));

    const days = Math.floor(diff.asDays());
    const hours = diff.hours();
    const minutes = diff.minutes();
    const seconds = diff.seconds();

    let result = '';

    if (days > 0) {
      result += days === 1 ? '1 jour, ' : `${days} jours, `;
    }

    if (hours > 0) {
      result += `${hours} heure${hours > 1 ? 's' : ''}, `;
    }

    if (minutes > 0) {
      result += `${minutes} minute${minutes > 1 ? 's' : ''}, `;
    }

    if (seconds > 0 && days === 0 && hours === 0) {
      result += `${seconds} seconde${seconds > 1 ? 's' : ''}`;
    }

    return result.replace(/, $/, '') || '0 seconde';
  }
}

