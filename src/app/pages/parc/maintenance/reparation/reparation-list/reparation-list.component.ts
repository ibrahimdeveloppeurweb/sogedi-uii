import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import Swal from 'sweetalert2';
import { Reparation } from '@core/models/parc-auto/reparation';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { ReparationService } from '@core/services/parc-auto/reparation.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { ReparationAddComponent } from '../reparation-add/reparation-add.component';
import { GlobalComponent } from 'src/app/global-component';
import { ReparationShowComponent } from '../reparation-show/reparation-show.component';
import { DevisService } from '@core/services/parc-auto/devis.service';
import { DevisAddComponent } from '../../devis/devis-add/devis-add.component';
import { RapportAddComponent } from '../../rapport/rapport-add/rapport-add.component';
import { RapportParcAutoService } from '@core/services/parc-auto/rapport.service';

@Component({
  selector: 'app-reparation-list',
  templateUrl: './reparation-list.component.html',
  styleUrls: ['./reparation-list.component.scss']
})
export class ReparationListComponent implements OnInit {

  @Input() isChild: boolean = false;
  breadCrumbItems!: Array<{}>;
  filterCollapsed: boolean = false;
  isLoading: boolean = false;
  selectedRowKeys: any[] = [];
  isTableView: boolean = false;
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  @Input() reparations: Reparation[];

  constructor(
    private fb: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private reparationService: ReparationService,
    private devisService: DevisService,
    private tokenService: TokenStorageService,
    private rapportService: RapportParcAutoService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
  }
  ngOnInit(): void {
    this.initFilterForm();
    this.getBreadCrumbItems();
    this.getReparation();
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Flottes', active: true },
      { label: 'Maintenance', active: true },
      { label: 'Intervention', active: true }
    ];
  }
  typeIntervention = [
    { key: "REPARATION", value: "REPARATION" },
    { key: "MAINTENANCE", value: "MAINTENANCE" },
  ];


  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['INTERVENTION'],
      name: [null],
      categorie: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      ordre: ['ASC'],
      count: [10],
    });
  }

  getReparation() {
    this.reparations = [];
    this.isLoading = true;
    this.reparationService.index().subscribe((res) => {
      if (res) {
        this.reparations = res;
        console.log(res)
        this.isLoading = false;
      }
    }, error => { });
  }

  appendToList(row): void {
    this.reparations.unshift(row);
  }

  update(row): void {
    const index = this.reparations.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.reparations[index] = row;
    }
  }
  showReparation(row) {
    this.reparationService.setReparation(row)
    this.modal(ReparationShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  editReparation(row) {
    this.reparationService.setReparation(row);
    this.reparationService.edit = true;
    this.modal(ReparationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerReparation(row): void {
    // this.vidangeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result == 'new') {
        this.reparationService.index().subscribe(res => { return this.reparations = res; }, error => { });
      }
    }, (reason) => { });
  }

  onDelete(reparation: Reparation) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Spprimer",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.reparationService.delete(reparation.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.reparations.findIndex(x => x.id === reparation.id);
            if (index !== -1) { this.reparations.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  onExport() {
    // this.categorieService.getExport(this.userSession.uuid, this.filter);
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
  }

  onPrinter() {
    // this.categorieService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }

  onGenerateImportModel() {
    // this.directionService.generateImportModel()
  }

  /**
      * Open modal
      * @param content modal content
      */
  add() {
    this.openModal(ReparationAddComponent, 'xl', true, 'static', false, false, '', {
      edit: false,
    });
  }

  edit(row) {
    this.openModal(ReparationAddComponent, 'lg', true, 'static', false, false, '', {
      edit: true,
      categorie: row,
      categorieP: row.categories
    });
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
        this.getReparation();
      }
    }, (reason) => { });
  }

  onFilter() {
    // this.filterService.type = this.type;
    // this.filter = null;
    // this.plaignants = [];
    // this.filterService.search($event, "plainte/plaignant", null).subscribe(
    //   res => {
    //     this.filter = this.filterService.filter;
    //     if (this.type === "PLAINGNANT") {
    //       this.plaignants = res.data;
    //       this.calculeWidget(this.plaignants)
    //       return this.plaignants;
    //     }
    //   },
    //   err => { }
    // );
    this.reparations = []
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
      res => {
        this.reparations = res.data;
        this.isLoading = false;
        // console.log(res.data,"data");
      }, err => { console.log('error de chargement du filtre', err); }
    )
  }
  addDevis(row) {
    this.devisService.reparation = row;
    this.modal(DevisAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  validation(item: any) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success ml-1',
        cancelButton: 'btn btn-warning ml-1'
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: '',
      text: "Voulez-vous démarrer l'intervention ?",
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: '<i class="fas fa-window-close"></i> Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      confirmButtonColor: '#1bc943',
      cancelButtonColor: '#ffc107'
    }).then((result: any) => {
      if (result.isConfirmed) {
        if (item && item.uuid) {
          this.reparationService.validate(item.uuid).subscribe(
            (res: any) => {
              if (res && res.status === 'success') {
                // Mettre à jour l'état de la réparation localement si besoin
                const index = this.reparations.findIndex(x => x.uuid === item.uuid);
                if (index !== -1) {
                  this.reparations[index] = { ...this.reparations[index], etat: 'EN COURS DE TRAITEMENT' };
                }
                Swal.fire('', 'La validation a été effectuée avec succès !', 'success');
              } else {
                Swal.fire('Erreur', 'Une erreur est survenue lors de la validation.', 'error');
              }
            },
            (error) => {
              Swal.fire('Erreur', 'Une erreur est survenue lors de la validation.', 'error');
            }
          );
        } else {
          Swal.fire('Erreur', "L'élément sélectionné est invalide.", 'error');
        }
      }
      // Si annulé ou fermé, rien à faire
    });
  }

  addRapport(row) {
    this.rapportService.rapport = row;
    this.modal(RapportAddComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.onFilter();
  }
}
