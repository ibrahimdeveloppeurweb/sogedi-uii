import { Component, OnInit } from '@angular/core';
import {FormGroup, UntypedFormGroup} from '@angular/forms';
import { Lot } from '@core/models/dmc/lot';
import { LotService } from '@core/services/dmc/lot.service';
import {NgbModal, NgbOffcanvas} from '@ng-bootstrap/ng-bootstrap';
import {GlobalComponent} from "../../../../../global-component";
import {environment} from "@env/environment";
import {ActivatedRoute, Router} from "@angular/router";
import {Location} from "@angular/common";
import {ContratMarcheService} from "@services/dmc/contrat-marche.service";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {DocumentAddComponent} from "@pages/projet/document/document-add/document-add.component";
import Swal from "sweetalert2";
import {DocViewerComponent} from "@shared/components/files/doc-viewer/doc-viewer.component";
import {DevisQuantitatifService} from "@services/dmc/devis-quantitatif.service";
import {PlanningProjetService} from "@services/dmc/planning-projet.service";

@Component({
  selector: 'app-lot-show',
  templateUrl: './lot-show.component.html',
  styleUrls: ['./lot-show.component.scss']
})
export class LotShowComponent implements OnInit {

  lot: any;
  lotUuid: string;
  filterForm!: UntypedFormGroup;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  currentTabs: string = 'INFOS';
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  publicUrl = environment.publicUrl;

  devisQuantitatifs: any[] = []
  plannings: any[] = []

  constructor(
      private router: Router,
      private location: Location,
      private route: ActivatedRoute,
      private modalService: NgbModal,
      private offcanvasService: NgbOffcanvas,
      private lotService: LotService,
      private uploadService: FolderUploadService,
      private dqService: DevisQuantitatifService,
      private planningProjetService: PlanningProjetService,
  ) {
    this.lotUuid = this.route.snapshot.params['id'];
  }

  ngOnInit() {
    this.getLot();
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
      { label: 'Lots', active: true }
    ];
  }

  onSelectTabs(tabs: string) {
    this.currentTabs = tabs;
    if(this.currentTabs === 'DEVIS_QUANTITATIFS') {
      this.getDevisQuantitatifs()
    } else if(this.currentTabs === 'PLANNING_PROJET') {
      this.getPlanningsProjets()
    }
  }

  getLot() {
    this.isLoading = true;
    this.lotService.show(this.lotUuid).subscribe((res:any) => {
          if(res) {
            this.lot = res.data;
            this.isLoading = false;
          }
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;}
    )
  }

  getDevisQuantitatifs() {
    this.isLoading = true;
    this.dqService.index(this.lotUuid).subscribe((res: any) => {
          this.devisQuantitatifs = res;
          this.isLoading = false;
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;})
  }

  getPlanningsProjets() {
    this.isLoading = true;
    this.planningProjetService.index(this.lotUuid).subscribe((res: any) => {
          this.plannings = res;
          this.isLoading = false;
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;})
  }

  onAddDocument() {
    const modalRef = this.modalService.open(DocumentAddComponent, {animation:true, size: 'lg', backdrop:'static', centered: true});
    modalRef.componentInstance.modalRefData = {data: this.lotUuid};
    modalRef.result.then((result: any) => {
      if(result === 'Success') {this.getLot()}
    }, (reason) => {});
  }

  onEdit(marche: any) {
    //
  }

  onDelete(lot: any) {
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
        const deletion = this.lotService.delete(lot.uuid).subscribe((res:any) => {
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
}
