import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CategorieAddComponent } from '../categorie-add/categorie-add.component';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
import { Globals } from '@core/helpers/globals';
import { Categorie } from '@core/models/rh/categorie';
import { GlobalComponent } from 'src/app/global-component';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { FilterService } from '@core/services/other/filter.service';
import { CategorieShowComponent } from '../categorie-show/categorie-show.component';
import { CategorieRhService } from '@core/services/rh/categorie.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-categorie-list',
  templateUrl: './categorie-list.component.html',
  styleUrls: ['./categorie-list.component.scss']
})
export class CategorieListComponent implements OnInit {
  @Input() categories: Categorie[] = [];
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
   type = "CATEGORIE";
   userSession = Globals.user;
   filter: any;
   columns: any[] = [];
 
   // Subscriptions
   unsubscribe: Subscription[] = [];
 
   constructor(
     private formBuilder: FormBuilder,
     private filterService: FilterService,
     private modalService: NgbModal,
     private categorieService: CategorieRhService,
     private permissionsService: NgxPermissionsService,
     private tokenService: TokenStorageService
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
     this.loadCategories();
   }
 
   ngOnDestroy() {
     // Nettoyer les subscriptions
     this.unsubscribe.forEach((sub) => sub.unsubscribe());
   }
 
   /**
    * Initialiser le formulaire de filtre
    */
   initFilterForm() {
     this.filterForm = this.formBuilder.group({
       libelle: [null],
       dateC: [null],
       dateF: [null],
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
      },
     ];
   }
 
   /**
    * Définir les breadcrumbs
    */
   getBreadCrumbItems() {
     this.breadCrumbItems = [
       { label: "Paramètres", active: true },
       { label: "Années d'exercice", active: true },
     ];
   }
 
   /**
    * Charger les années si elles ne sont pas fournies en Input
    */
   loadCategories() {
     if (!this.categories || this.categories.length === 0) {
       this.isLoading = true;
       const subscription = this.categorieService.index().subscribe(
         (res: Categorie[]) => {
           this.categories = res;
           this.isLoading = false;
         },
         (error) => {
           console.error("Erreur lors du chargement des années:", error);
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
     console.log("Filtres appliqués:", filterData);
 
     // Implémentation du filtrage
     this.isLoading = true;
     
      this.categories = [];
     this.filterService.search(filterData, 'rh/absence', null).subscribe(res => {      
          this.categories = res.data;
         return this.categories;
     }, err => { })
 
 
     // Pour l'exemple, on simule un filtrage local
     setTimeout(() => {
       this.isLoading = false;
     }, 1000);
   }
 
   /**
    * Réinitialiser le formulaire de filtre
    */
   onResetFilterForm() {
     this.filterForm.reset();
     this.filterForm.get("count")?.setValue(10);
     this.loadCategories(); // Recharger les données
   }
 
   /**
    * Ajouter une nouvelle année
    */
   addCategorie() {
     this.modalService.dismissAll();
     this.categorieService.edit = false;
     this.openModal(CategorieAddComponent, "md", true, "static");
   }
 
   /**
    * Afficher les détails d'une année
    */
   showCategorie(row: Categorie) {
    console.log('row',row)

     this.categorieService.setCategorie(row);
     this.openModal(CategorieShowComponent, "md", true, "static");
   }
 
   /**
    * Modifier une année
    */
   editCategorie(row: Categorie) {
     this.categorieService.setCategorie(row);
     this.categorieService.edit = true;
     this.openModal(CategorieAddComponent, "md", true, "static");
   }
 
   /**
    * Supprimer une année
    */
   delete(item: Categorie) {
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
           const deletion = this.categorieService.delete(item.uuid).subscribe(
             (res: any) => {
               if (res.status === "success") {
                 const index = this.categories.findIndex((x) => x.id === item.id);
                 if (index !== -1) {
                   this.categories.splice(index, 1);
                 }
 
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
 
   /**
    * Imprimer la liste
    */
   onPrinter() {
     this.categorieService.printer("LISTE", this.userSession.uuid, this.filter);
   }
 
   /**
    * Imprimer une année spécifique
    */
   printerCategorie(row: Categorie): void {
     this.categorieService.printer("SHOW", this.userSession.uuid, row.uuid);
   }
 
   /**
    * Exporter les données
    */
   onExport() {
     this.categorieService.export("LISTE",this.userSession.uuid, this.filter);
   }
 
   /**
    * Ouvrir le modal d'importation
    */
   onImportation() {
     this.modalService.dismissAll();
     const ImportationComponent = null
     const modalRef = this.modalService.open(ImportationComponent);
     modalRef.componentInstance.type = this.type;
 
     modalRef.result.then(
       (result: any) => {
         if (result === "success") {
           this.loadCategories(); // Recharger les données
         }
       },
       (reason) => {}
     );
   }
 
   /**
    * Générer un modèle d'importation
    */
   onModel() {
     this.categorieService.getGenerer();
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
         if (result === "new" || result === "updated") {
           this.loadCategories(); // Recharger les données
         }
       },
       (reason) => {}
     );
   }
 
   /**
    * Getter pour accéder aux contrôles du formulaire
    */
   get f() {
     return this.filterForm.controls;
   }
}
