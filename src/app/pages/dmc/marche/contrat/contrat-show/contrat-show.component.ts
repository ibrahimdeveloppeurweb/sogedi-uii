import { Component, OnInit } from '@angular/core';
import {UntypedFormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {environment} from "@env/environment";
import {ActivatedRoute, Router} from "@angular/router";
import {Location} from "@angular/common";
import {NgbModal, NgbOffcanvas} from "@ng-bootstrap/ng-bootstrap";
import {MarcheService} from "@services/dmc/marche.service";
import {LotService} from "@services/dmc/lot.service";
import {ContratMarcheService} from "@services/dmc/contrat-marche.service";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {DocumentAddComponent} from "@pages/projet/document/document-add/document-add.component";
import Swal from "sweetalert2";
import {DocViewerComponent} from "@shared/components/files/doc-viewer/doc-viewer.component";
import {OsService} from "@services/dmc/os.service";
import {MarcheContratAddComponent} from "@pages/dmc/marche/contrat/contrat-add/contrat-add.component";
import moment from "moment/moment";

@Component({
  selector: 'app-contrat-marche-show',
  templateUrl: './contrat-show.component.html',
  styleUrls: ['./contrat-show.component.scss']
})
export class ContratShowComponent implements OnInit {

  contrat: any;
  contratUuid: string;
  filterForm!: UntypedFormGroup;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  currentTabs: string = 'INFOS';
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  publicUrl = environment.publicUrl;

  lots: any[] = []
  os: any[] = []

  osListLength = 0

  constructor(
      private router: Router,
      private location: Location,
      private route: ActivatedRoute,
      private modalService: NgbModal,
      private offcanvasService: NgbOffcanvas,
      private contratMarcheService: ContratMarcheService,
      private lotService: LotService,
      private uploadService: FolderUploadService,
      private ordreService: OsService
  ) {
    this.contratUuid = this.route.snapshot.params['id'];
  }

  ngOnInit() {
    this.getContrat();
  }

  goBack() {
    this.location.back();
  }

  /**
   * BreadCrumb
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'DCPM', active: true },
      { label: 'Contrats marchés', active: true }
    ];
  }

  onSelectTabs(tabs: string) {
    this.currentTabs = tabs;
    if(this.currentTabs === 'OS') {
      this.getOs()
    } else if(this.currentTabs === 'LOTS') {
      this.getLots()
    }
  }

  getContrat() {
    this.isLoading = true;
    this.contratMarcheService.show(this.contratUuid).subscribe((res:any) => {
          if(res) {
            this.contrat = res.data;
            this.lots = res.data ? res.data.lots : [];
            this.isLoading = false;
          }
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;}
    )
  }

  getLots() {
    this.isLoading = true;
    this.getContrat()
    /*this.lotService.index(this.contratUuid).subscribe((res: any) => {
          this.lots = res;
          this.isLoading = false;
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;})*/
  }

  getOs() {
    this.isLoading = true;
    this.ordreService.index(this.contratUuid).subscribe((res: any) => {
          this.os = res;
          this.isLoading = false;
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;})
  }

  onAddDocument() {
    const modalRef = this.modalService.open(DocumentAddComponent, {animation:true, size: 'lg', backdrop:'static', centered: true});
    modalRef.componentInstance.modalRefData = {data: this.contratUuid};
    modalRef.result.then((result: any) => {
      if(result === 'Success') {this.getContrat()}
    }, (reason) => {});
  }

  onEdit(contrat: any) {
    console.log(contrat)
    this.openModal(
        MarcheContratAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, contrat: contrat, marche: this.contrat?.marche }
    );
  }

  onDelete(marche: any) {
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
        const deletion = this.contratMarcheService.delete(marche.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.goBack()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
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

  onViewFile(file:any) {
    const modalRef = this.offcanvasService.open(DocViewerComponent, {animation:true, position: 'end', panelClass: 'wide-offcanvas'});
    modalRef.componentInstance.modalRefData = {data:file};
  }

  displayData(value) {
    let data = 'N/A'
    if (value) {
      data = value
    }
    return data
  }

  onReturnLibelle(value) {
    if (value === "BUREAU_ETUDE") {
      return 'Bureau d\'étude'
    } else if (value === "MISSION_CONTROLE") {
      return 'Mission de contrôle'
    } else if (value === "ENTREPRISE_TRAVAUX") {
      return 'Entreprise de travaux'
    } else if (value ===  "FOURNISSEUR_PRESTATAIRE") {
      return 'Fournisseur / prestataire'
    } else {
      return 'Tiers'
    }
  }

  openModal(
      content: any,
      size?: "sm" | "md" | "lg" | "xl" | string,
      centered: boolean = true,
      backdrop?: boolean | "static",
      fullscreen?: boolean,
      scrollable?: boolean,
      windowClass?: string,
      datas?: any
  ) {
    const modalRef = this.modalService?.open(content, {
      ariaLabelledBy: "modal-basic",
      size: size,
      centered: centered,
      backdrop: backdrop,
      windowClass: windowClass,
      fullscreen: fullscreen,
      scrollable: scrollable,
      animation: true,
    });

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then(
        (result: any) => {
          this.getContrat();
        },
        (reason) => {}
    );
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
