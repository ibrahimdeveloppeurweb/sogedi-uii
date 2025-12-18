import { Component, Input, OnInit, OnDestroy } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { NgbActiveModal, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NgxPermissionsService } from "ngx-permissions";
import { Subscription } from "rxjs";
import Swal from "sweetalert2";

import { CircuitAddComponent } from "../circuit-add/circuit-add.component";
import { CircuitShowComponent } from "../circuit-show/circuit-show.component";
import { GlobalComponent } from "src/app/global-component";
import { Circuit } from "@core/models/setting/circuit";
import { CircuitService } from "@core/services/setting/circuit.service";
import { Globals } from "@core/helpers/globals";
import { FilterService } from "@core/services/other/filter.service";
import { EmitterService } from "@core/services/extra/emitter.service";
import { TokenStorageService } from "@core/services/extra/token-storage.service";

@Component({
  selector: "app-circuit-list",
  templateUrl: "./circuit-list.component.html",
  styleUrls: ["./circuit-list.component.scss"],
})
export class CircuitListComponent implements OnInit, OnDestroy {
  @Input() circuits: Circuit[] = [];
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

  // Variables existantes
  dtOptions: any = {};
  type = "CIRCUIT";
  userSession = Globals.user;
  filter: any;
  columns: any[] = [];

  // Subscriptions
  unsubscribe: Subscription[] = [];

  constructor(
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private modalService: NgbModal,
    private circuitService: CircuitService,
    private permissionsService: NgxPermissionsService,
    private tokenService : TokenStorageService
  ) {
    this.initFilterForm();
    this.getColumns();
    this.getBreadCrumbItems();

    // Permissions    
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);    
    
  }

  ngOnInit() {
    this.dtOptions = Globals.dataTable;
    this.loadCircuits();
    
    const eventSubscription = this.emitter.event.subscribe((data) => {
      if (data.action === 'CIRCUIT_ADD' || 
          data.action === 'CIRCUIT_UPDATED' || 
          data.action === 'CIRCUIT_DELETED' ||
          data.action === 'CIRCUIT_REFRESH') {
          this.loadCircuits();         
      }
    });
    this.unsubscribe.push(eventSubscription);
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sub) => sub.unsubscribe());
  }



  /**
   * Initialiser le formulaire de filtre
   */
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      name: [null],
      dateCreation: [null],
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
        name: "dateCreation",
        dataField: "dateCreation",
        caption: "Date de création",
        datatype: "string",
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
      { label: "Circuits de validation", active: true },
    ];
  }

  loadCircuits(refresh?) {
    if (!this.circuits || this.circuits.length === 0 || refresh) {
      this.isLoading = true;
      const subscription = this.circuitService.index().subscribe(
        (res: Circuit[]) => {
          // Formater les dates à la réception
          this.circuits = (res || []).map(item => Globals.formatCreatedAt(item));
          this.isLoading = false;
        },
        (error) => {
          this.isLoading = false;
        }
      );
      this.unsubscribe.push(subscription);
    }
  }

  /**
   * Filtrer les données
   */
  onFilter() {
    const filterData = this.filterForm.getRawValue();
    this.isLoading = true;
    
    this.circuits = [];
    const filterSubscription = this.filterService.search(filterData, 'setting/circuit', null).subscribe(
      res => {      
        this.circuits = (res.data || []).map(item => Globals.formatCreatedAt(item));
        this.isLoading = false;
      }, 
      err => { 
        this.isLoading = false;
      }
    );
    this.unsubscribe.push(filterSubscription);
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.loadCircuits(true);
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
  }

  onPrinter() {
    // this.circuitService.printer("LISTE", this.userSession.uuid, this.filter);
  }

 printerCircuit(row: Circuit): void {
    // this.circuitService.printer("SHOW", this.userSession.uuid, row.uuid);
}
  /**
   * Ajouter un nouveau circuit
   */
  addCircuit() {
    this.modalService.dismissAll();
    this.circuitService.edit = false;
    this.openModal(CircuitAddComponent, "md", true, "static");
  }

  /**
   * Afficher les détails d'un circuit
   */
  showCircuit(row: Circuit) {
    this.circuitService.setCircuit(row);
    this.openModal(CircuitShowComponent, "md", true, "static");
  }

  /**
   * Modifier un circuit
   */
  editCircuit(row: Circuit) {
    this.circuitService.setCircuit(row);
    this.circuitService.edit = true;
    this.openModal(CircuitAddComponent, "md", true, "static");
  }

  /**
   * Supprimer un circuit
   */
  delete(item: Circuit) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light",
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons
      .fire({
        title: "Supprimer",
        text: "Voulez-vous supprimer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          const deletion = this.circuitService.delete(item.uuid).subscribe(
            (res: any) => {
              if (res.status === "success") {
                this.loadCircuits(true);          

                Swal.fire({
                  title: "Supprimé!",
                  text: "L'enregistrement a été supprimé.",
                  icon: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
              }
            },
            (error) => {
              Swal.fire({
                title: "Erreur!",
                text: "Une erreur est survenue lors de la suppression.",
                icon: "error",
              });
            }
          );
          this.unsubscribe.push(deletion);
        }
      });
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
          console.log("Suppression multiple:", this.selectedRowKeys);
          // TODO: Implémenter la suppression multiple
          // Puis émettre : this.emitter.emit({action: 'CIRCUIT_REFRESH'});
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

  /**
   * Ouvrir un modal
   */
  openModal(
    component: any,
    size: "sm" | "md" | "lg" | "xl" = "md",
    centered: boolean = true,
    backdrop: boolean | "static" = "static"
  ) {
    const modalRef = this.modalService.open(component, {
      ariaLabelledBy: "modal-basic-title",
      size: size,
      centered: centered,
      backdrop: backdrop,
    });

    modalRef.result.then(
      (result: any) => {        
        if (result === 'new' || result === 'updated') {
            this.loadCircuits(true);          
        }
      },
      (reason) => {
        console.log('Modal fermé sans résultat:', reason);
      }
    );
  }

  /**
   * Getter pour accéder aux contrôles du formulaire
   */
  get f() {
    return this.filterForm.controls;
  }
}