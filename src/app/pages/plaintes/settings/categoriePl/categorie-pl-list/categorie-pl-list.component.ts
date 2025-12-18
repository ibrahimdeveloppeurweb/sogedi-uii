// import { Globals } from '@shared/utils/globals';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ImportationService } from '@core/services/other/importation.service';
import { CategoriePlainte } from '@core/models/plainte/categorie-plainte';
import { CategoriePlainteService } from '@core/services/plainte/categorie-plainte.service';
import { CategoriePlAddComponent } from '../categorie-pl-add/categorie-pl-add.component';
import { CategoriePlShowComponent } from '../categorie-pl-show/categorie-pl-show.component';
import { UntypedFormGroup, FormBuilder } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { FilterService } from '@core/services/other/filter.service';
// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';

@Component({
  selector: 'app-categorie-pl-list',
  templateUrl: './categorie-pl-list.component.html',
  styleUrls: ['./categorie-pl-list.component.scss']
})
export class CategoriePlListComponent implements OnInit {

  @Input() categories: CategoriePlainte[];
  @Input() filter: any;
  dtOptions: any = {};
  type = 'CATEGORIE';
  columns: any[] = [];
  breadCrumbItems!: Array<{}>;
  filterCollapsed: boolean = false;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private importationService: ImportationService,
    private categorieService: CategoriePlainteService,
    private permissionsService: NgxPermissionsService,
    private fb: FormBuilder
    ) {
      const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
      this.permissionsService.loadPermissions(permission);
    }

  ngOnInit(): void {
    this.initFilterForm();
    this.getCategorie();
    this.getColumns();
    this.getBreadCrumbItems();
  }

  /**
      * BreadCrumb
      */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      // { label: 'Paramètre', active: true },
      { label: 'Categorie', active: true }
    ];
  } 

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['CATEGORIE'],
      libelle:[ null],
      ordre:[ null],
      count: [25]
    });
  }

  // appendToList(row): void {
  //   this.categories.unshift(row);
  // }

  getColumns() {
    return this.columns = [
      { 
        dataField: 'libelle', 
        caption: "Libellé", 
        datatype: 'string', 
        alignment: "left" 
      },
      {
        dataField: 'creation',
        caption: "Crée le",
        datatype: 'string',
        alignment: "left",
        calculateCellValue: (row: any) =>
          row.createdAt ? `${row.createdAt} ` : '—' 
      },
      // {
      //   dataField: 'chef',
      //   caption: "Chef",
      //   datatype: 'string',
      //   alignment: "left",
      //   calculateCellValue: (row: any) =>
      //     row.chef ? `${row.chef.title} ` : 'PAS ENCORE ATTRIBUE'
      // }
    ]
  }

  // update(row): void {
  //   const index = this.categories.findIndex(x => x.uuid === row.uuid);
  //   if (index !== -1) {
  //     this.categories[index] = row;
  //   }
  // }

  

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; 
    this.selectedRowsData = event.selectedRowsData; 
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  onGenerateImportModel(){
    // this.directionService.generateImportModel();

  }

  // add() {
  //   this.modalService.dismissAll();
  //   this.categorieService.edit = false;
  //   this.modal(CategoriePlAddComponent, 'modal-basic-title', 'md', true, 'static');
  // }

  // show(row) {
  //   this.categorieService.setCategorie(row)
  //   this.modal(CategoriePlShowComponent, 'modal-basic-title', 'md', true, 'static')
  // }
  // edit(row) {
  //   this.categorieService.setCategorie(row);
  //   this.categorieService.edit = true;
  //   this.modal(CategoriePlAddComponent, 'modal-basic-title', 'md', true, 'static');
  // }

  /**
      * Open modal
      * @param content modal content
      */
    add() {
    this.openModal(CategoriePlAddComponent, 'md', true, 'static', false, false, '',  {
      edit: true,
    });
      }
   
     edit(row) {
      this.openModal(CategoriePlAddComponent, 'lg', true, 'static', false, false, '',  {
        edit: true,
        categorie: row,
        categorieP: row.categories
      });
           }
  
     show(row) {
      this.openModal(CategoriePlShowComponent, 'lg', true, 'static', false, false, '',  {
        edit: true,
        categorie: row,
        categorieP: row.categories
      });
  } 

  openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getCategorie();
      }
    }, (reason) => {});
  }

  getCategorie(){
    this.categorieService.index().subscribe((res:any) => {
      this.categories = res;
    })
  }


  printer(row): void {
    // this.categorieService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  onFilter(){
    this.categories = []
    this.filterService.search(this.filterForm.getRawValue(), 'Paramètre',null).subscribe(
    res => {
      this.categories = res.data;
      // console.log(res.data,"data");
    }, err => { }
  )

  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('CATEGORIE');
  }

  delete(item) {
    // Swal.fire({
    //   title: '',
    //   text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
    //   showCancelButton: true,
    //   showCloseButton: true,
    //   cancelButtonText: 'Annuler',
    //   confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
    //   confirmButtonColor: '#d33',
    // }).then((willDelete) => {
    //   if (willDelete.dismiss) {
    //   } else {
    //     this.categorieService.getDelete(item.uuid).subscribe((res: any) => {
    //       if (res.status === 'success') {
    //         const index = this.categories.findIndex(x => x.id === item.id);
    //         if (index !== -1) { this.categories.splice(index, 1); }
    //         Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
    //       }
    //     });
    //   }
    // });
  }

  onPrinter() {
    // this.categorieService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }

  onExport() {
    // this.categorieService.getExport(this.userSession.uuid, this.filter);
  }

  onModel(){
    this.categorieService.getGenerer();
  }

  onImportation() {
    this.modalService.dismissAll();
    this.importationService.setType(this.type);
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
}

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }
}
