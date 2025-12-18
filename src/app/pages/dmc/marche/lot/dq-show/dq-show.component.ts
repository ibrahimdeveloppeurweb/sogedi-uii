import { Component, OnInit } from '@angular/core';
import {UntypedFormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {environment} from "@env/environment";
import {ActivatedRoute, Router} from "@angular/router";
import {Location} from "@angular/common";
import {NgbModal, NgbOffcanvas} from "@ng-bootstrap/ng-bootstrap";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {DevisQuantitatifService} from "@services/dmc/devis-quantitatif.service";
import {DocumentAddComponent} from "@pages/projet/document/document-add/document-add.component";
import Swal from "sweetalert2";
import {DocViewerComponent} from "@shared/components/files/doc-viewer/doc-viewer.component";
import {RabaisService} from "@services/dmc/rabais.service";
import {LotService} from "@services/dmc/lot.service";
import {ImportDqComponent} from "@pages/dmc/marche/lot/dq-show/import-dq/import-dq.component";
import {DqAddComponent} from "@pages/dmc/marche/lot/dq-add/dq-add.component";
import moment from "moment";

@Component({
  selector: 'app-dq-show',
  templateUrl: './dq-show.component.html',
  styleUrls: ['./dq-show.component.scss']
})
export class DqShowComponent implements OnInit {

  dq: any;
  dqUuid: string;
  filterForm!: UntypedFormGroup;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  currentTabs: string = 'INFOS';
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  publicUrl = environment.publicUrl;

  rabais: any[] = []
  tasks: any[] = []
  parentsArray: any[] = []
  totalDq = 0

  constructor(
      private router: Router,
      private location: Location,
      private route: ActivatedRoute,
      private modalService: NgbModal,
      private offcanvasService: NgbOffcanvas,
      private uploadService: FolderUploadService,
      private dqService: DevisQuantitatifService,
      private rabaisService: RabaisService,
      private lotService: LotService
  ) {
    this.dqUuid = this.route.snapshot.params['id'];
  }

  ngOnInit() {
    this.getDq();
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
      { label: 'Devis Quantitatif - Estimatif', active: true }
    ];
  }

  onSelectTabs(tabs: string) {
    this.currentTabs = tabs;
    if(this.currentTabs === 'RABAIS') {
      this.getRabais()
    }
  }

  getDq() {
    this.isLoading = true;
    this.dqService.show(this.dqUuid).subscribe((res:any) => {
          if(res) {
            this.dq = res;
            this.parseTaskData(this.dq.options)
            this.isLoading = false;
          }
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;}
    )
  }

  parseTaskData(data) {
    if (!data || !Array.isArray(data)) {
      console.warn('Données invalides pour parseTaskData');
      return;
    }

    this.tasks = [];
    data.forEach((task) => {
      this.tasks.push({
        id: task.uuid,
        code: task.code,
        priority: task.priorite ? task.priorite : null,
        title: task.libelle,
        parentId: task.parentId ? task.parentId : null,
        price: task.prix ? task.prix : null,
        quantity: task.quantite ? task.quantite : null,
        unite: task.unite ? task.unite : null,
        total: task.total ? task.total : null,
        start: task.dateD ? task.dateD : null,
        end: task.dateF ? task.dateF : null,
      })
    })
    this.getRecap()
  }

  getRabais() {
    this.isLoading = true;
    this.rabaisService.index(this.dqUuid).subscribe((res: any) => {
          this.rabais = res;
          this.isLoading = false;
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;})
  }

  onAddDocument() {
    const modalRef = this.modalService.open(DocumentAddComponent, {animation:true, size: 'lg', backdrop:'static', centered: true});
    modalRef.componentInstance.modalRefData = {data: this.dqUuid};
    modalRef.result.then((result: any) => {
      if(result === 'Success') {this.getDq()}
    }, (reason) => {});
  }

  onEdit(dq: any) {
    this.openModal(
        DqAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, dq: dq },
    );
  }

  onDelete(dq: any) {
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
        const deletion = this.dqService.delete(dq.uuid).subscribe((res:any) => {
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

  getTaskChildren(taskId) {
    return this.tasks.filter(child => child.parentId === taskId)
  }

  getRecap() {
    console.log(this.tasks)

    // Réinitialisation du tableau pour éviter les doublons
    this.parentsArray = [];

    // Récupération des tâches parent uniquement
    let onlyParentsArray = this.tasks.filter(task => task.parentId === null);
    let totalDqe = 0;

    onlyParentsArray.forEach(parent => {
      let totalParent = 0;
      let children = this.getTaskChildren(parent.id);

      if (children && children.length > 0) {
        // Si le parent a des enfants, calculer la somme des totaux des enfants
        totalParent = children.reduce((sum, child) => {
          let childTotal = child.total || (child.price && child.quantity ? child.price * child.quantity : 0);
          return sum + childTotal;
        }, 0);
      } else {
        // Si pas d'enfants, utiliser le total du parent ou calculer prix * quantité
        totalParent = parent.total || (parent.price && parent.quantity ? parent.price * parent.quantity : 0);
      }

      let object = {
        code: parent.code,
        designation: parent.title,
        total: totalParent,
        percent: 0
      };

      this.parentsArray.push(object);
      totalDqe += totalParent;
    });

    this.totalDq = totalDqe;
    console.log("Total DQ", this.totalDq);

    // Calcul des pourcentages
    this.parentsArray.forEach(parent => {
      parent.percent = totalDqe > 0 ? (parent.total * 100) / totalDqe : 0;
      console.log(parent);
    });

    return this.parentsArray;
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
        (result: any) => {},
        (reason) => {}
    );
  }

  import() {
    if ((this.dq.validate === "BROUILLON" || this.dq.validate === "REVISION") && this.dq.etat !== 'VALIDE') {
      this.modalService.dismissAll();
      this.lotService.setLot(this.dq.lot)
      this.dqService.setDq(this.dq)
      // this.openModal(ImportComponent, "xl", true, "static", false, false, "", {type: 'DQE'});
      this.openModal(ImportDqComponent, "xl", true, "static", false, false, "", {type: 'DQE'});
    } else {
      Swal.fire('', 'Impossible d\'importer le DQE si celui-ci est déjà validé ou soumit à validation.', 'warning');
    }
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

  onShowDQ(dq: any) {
    this.router.navigateByUrl(`/admin/dmc/dq/show/${dq.uuid}/gantt/DQ`)
  }

  onShowBPU(dq: any) {
    this.router.navigateByUrl(`/admin/dmc/dq/show/${dq.uuid}/gantt/BPU`)
  }

  onShowDQE(dq: any) {
    this.router.navigateByUrl(`/admin/dmc/dq/show/${dq.uuid}/gantt/DQE`)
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
