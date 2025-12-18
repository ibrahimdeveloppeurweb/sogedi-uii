import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { AbsenceMotifAddComponent } from '../absence-motif-add/absence-motif-add.component';
import { NgxPermissionsService } from 'ngx-permissions';
import { AbsenceMotifShowComponent } from '../absence-motif-show/absence-motif-show.component';
import { AbsenceMotif } from '@core/models/rh/absence-motif';
import { Globals } from '@core/helpers/globals';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';
import { FilterService } from '@core/services/other/filter.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { Subscription } from 'rxjs';
import { TokenStorageService } from '@core/services/extra/token-storage.service';


@Component({
  selector: 'app-absence-motif-list',
  templateUrl: './absence-motif-list.component.html',
  styleUrls: ['./absence-motif-list.component.scss']
})
export class AbsenceMotifListComponent implements OnInit {

  @Input() motifs: AbsenceMotif[];
  @Input() action: boolean = true;
  // Variables pour la nouvelle interface
  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  isdeleteView: boolean = false;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;

  // Variables pour la sélection multiple
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  unsubscribe: Subscription[] = [];

  dtOptions: any = {};
  userSession = Globals.user;
  filter: any;
  type = "MOTIF"
  columns: any[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private tokenService : TokenStorageService,
    private modalService: NgbModal,
    private motifService: AbsenceMotifService,
    private filterService: FilterService,
    private permissionsService: NgxPermissionsService
  )
  {
    this.initFilterForm();
    this.getColumns();
    this.getBreadCrumbItems();

    // Permissions
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
  }


  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
    this.loadMotifAbsence(); // Recharger les données
  }



  /**
     * Initialiser le formulaire de filtre
  */
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      name: [null],
      dateC: [null],
      count: [10],
      type: [this.type],
    });
  }

  /**
   * Définir les colonnes pour le tableau
   */
  getColumns() {
    this.columns = [
      {
        name: "libelle",
        dataField: "libelle",
        caption: "Libellé",
        datatype: "string",
        alignment: "left",
      },
      {
        name: "jour",
        dataField: "jour",
        caption: "Nombre de jour",
        datatype: "string",
        alignment: "left",
      },
      {
        name: "dateCreation",
        dataField: "dateCreation", // ← Pointer vers la propriété transformée
        caption: "Date de création",
        datatype: "string", // ← string car déjà formatée
        alignment: "left",
      }
    ];
  }

  /**
   * Définir les breadcrumbs
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: "Paramètres", active: true },
      { label: "Absence motif", active: true }
    ];
  }


  ngOnInit() {
    this.dtOptions = Globals.dataTable;
  }


  appendToList(row): void {
    this.motifs.unshift(row);
  }
  update(row): void {
    const index = this.motifs.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.motifs[index] = row;
    }
  }

  addAbsenceMotif() {
    this.modalService.dismissAll();
    this.motifService.edit = false;
    this.modal(AbsenceMotifAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  show(row) {
    this.motifService.setAbsenceMotif(row)
    this.modal(AbsenceMotifShowComponent, 'modal-basic-title', 'md', true, 'static')
  }

  edit(row) {
    this.motifService.setAbsenceMotif(row);
    this.motifService.edit = true;
    this.modal(AbsenceMotifAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  delete(item?) {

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
          }).then((result) => {
            if (result.isConfirmed) {
              const deletion = this.motifService.delete(item.uuid).subscribe((res) => {
               if (res.status === 'success') {
                  const index = this.motifs.findIndex(x => x.id === item.id);
                  if (index !== -1) { this.motifs.splice(index, 1); }
                }
              })
              this.unsubscribe.push(deletion);
            } else if (result.dismiss === Swal.DismissReason.cancel) {}
          });
  
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result == 'new') {
        this.loadMotifAbsence()
      }
    }, (reason) => { });
  }

  onPrinter() {
    this.motifService.printer('LISTE',  this.userSession.uuid, this.filter);
  }

  printerMotif(row): void {
    this.motifService.printer('SHOW', this.userSession.uuid, row.uuid);
  }

  onExport() {
    this.motifService.export(this.userSession.uuid, this.filter);
  }

  onImportation() {
    this.modalService.dismissAll();
      // const modalRef = this.modalService.open(ImportationComponent);
      // modalRef.componentInstance.type = this.type;
  }

  onModel(){
    this.motifService.getGenerer();
  }

   /**
     * Supprimer plusieurs éléments sélectionnés
     */
    deleteMultiple() {
      if (this.selectedRowsData.length === 0) {
        return;
      }
  
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-danger ms-2",
          cancelButton: "btn btn-light",
        },
        buttonsStyling: false,
      });
  
      swalWithBootstrapButtons
        .fire({
          title: "Supprimer la sélection",
          text: `Voulez-vous supprimer les ${this.selectedRowsData.length} éléments sélectionnés ?`,
          icon: "question",
          showCancelButton: true,
          confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
          cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
          reverseButtons: true,
        })
        .then((result) => {
          if (result.isConfirmed) {
            // Implémentation de la suppression multiple
            console.log("Suppression multiple:", this.selectedRowKeys);
            // Ici, vous devriez appeler votre service pour supprimer les éléments
          }
        });
    }
  
    /**
     * Gérer le changement de sélection dans le tableau
     */
    handleSelectionChange(event: any) {
      this.selectedRowKeys = event.selectedRowKeys;
      this.selectedRowsData = event.selectedRowsData;
      this.isdeleteView = this.selectedRowsData.length > 0;
    }
    

    loadMotifAbsence(refress?) {
             this.isLoading = true;
          const subscription = this.motifService.index().subscribe(
            (res: AbsenceMotif[]) => {
              // Transformation des données avec formatage de la date
              this.motifs = (res || []).map(item => Globals.formatCreatedAt(item));
              this.isLoading = false;             
            },
            (error) => {
              console.error("Erreur lors du chargement des années:", error);
              this.isLoading = false;
            }
          );
          this.unsubscribe.push(subscription);
    }
  
    /**
     * Imprimer une année spécifique
     */
    printer(row: AbsenceMotif): void {
      this.motifService.printer("SHOW", this.userSession.uuid, row.uuid);
    }

    /**
   * Filtrer les données
   */
  onFilter() {
    const filterData = this.filterForm.getRawValue();
    this.isLoading = true;
    
    this.motifs = [];
    const filterSubscription = this.filterService.search(filterData, 'rh/absence', null).subscribe(
      res => {      
        this.motifs = (res.data || []).map(item => Globals.formatCreatedAt(item));
        this.isLoading = false;
      }, 
      err => { 
        this.isLoading = false;
      }
    );
    this.unsubscribe.push(filterSubscription);
  }
}
