// import { Globals } from '@shared/utils/globals';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
// import { ImportationService } from '@service/importation.service';
import { CaracteristiquePlainte } from '@core/models/plainte/caracteristique-plainte';
import { CaracteristiquePlainteService } from '@core/services/plainte/caracteristique-plainte.service';
import { CaracteristiquePlAddComponent } from '../caracteristique-pl-add/caracteristique-pl-add.component';
import { CaracteristiquePlShowComponent } from '../caracteristique-pl-show/caracteristique-pl-show.component';
import { UntypedFormGroup, FormBuilder } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
import { GlobalComponent } from 'src/app/global-component';

// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';

@Component({
  selector: 'app-caracteristique-pl-list',
  templateUrl: './caracteristique-pl-list.component.html',
  styleUrls: ['./caracteristique-pl-list.component.scss']
})
export class CaracteristiquePlListComponent implements OnInit {

  @Input() caracteristiques: CaracteristiquePlainte[];
  @Input() filter: any;
  columns: any[] = [];
  dtOptions: any = {};
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  breadCrumbItems!: Array<{}>;
  filterCollapsed: boolean = false;
  filterForm!: UntypedFormGroup;
  type = 'CARACTERISTIQUE';
  title: string = 'CARACTÉRISTIQUE';
  counts = GlobalComponent.counts;

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private fb: FormBuilder,
    private filterService: FilterService,
    // private importationService: ImportationService,
    private caracteristiqueService: CaracteristiquePlainteService,
    private permissionsService: NgxPermissionsService
    ) {
      const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
      this.permissionsService.loadPermissions(permission);
    }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
    // this.emitter.event.subscribe((data) => {
    //   if (data.action === 'CATEGORIE_PLAINTE_ADD') {
    //     this.appendToList(data.payload);
    //   }
    //   if (data.action === 'CATEGORIE_PLAINTE_UPDATED') {
    //     this.update(data.payload);
    //   }
    // });
    this.initFilterForm();
    this.getCaracteristique();
    this.getColumns();
    this.getBreadCrumbItems();
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['CARACTERISTIQUE'],
      libelle:[ null],
      ordre:[ null],
      count: [25]
    });
  }

  getCaracteristique(){
    this.caracteristiqueService.index().subscribe((res:any) => {
      this.caracteristiques = res;
    })
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      // { label: 'Paramètre', active: true },
      { label: 'Caracteristique', active: true }
    ];
  }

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

  appendToList(row): void {
    this.caracteristiques.unshift(row);
  }

  update(row): void {
    const index = this.caracteristiques.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.caracteristiques[index] = row;
    }
  }

  // add() {
  //   this.modalService.dismissAll();
  //   this.caracteristiqueService.edit = false;
  //   this.modal(CaracteristiquePlAddComponent, 'modal-basic-title', 'md', true, 'static');
  // }

  // show(row) {
  //   this.caracteristiqueService.setCaracteristique(row)
  //   this.modal(CaracteristiquePlShowComponent, 'modal-basic-title', 'md', true, 'static')
  // }
  // edit(row) {
  //   this.caracteristiqueService.setCaracteristique(row);
  //   this.caracteristiqueService.edit = true;
  //   this.modal(CaracteristiquePlAddComponent, 'modal-basic-title', 'md', true, 'static');
  // }

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; 
    this.selectedRowsData = event.selectedRowsData; 
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('CARACTERISTIQUE');
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  printer(row): void {
    // this.caracteristiqueService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  onFilter(){
    this.caracteristiques = []
    this.filterService.search(this.filterForm.getRawValue(), 'Paramètre',null).subscribe(
    res => {
      this.caracteristiques = res.data;
      // console.log(res.data,"data");
    }, err => { }
  )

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
    //     this.caracteristiqueService.getDelete(item.uuid).subscribe((res: any) => {
    //       if (res.status === 'success') {
    //         const index = this.caracteristiques.findIndex(x => x.id === item.id);
    //         if (index !== -1) { this.caracteristiques.splice(index, 1); }
    //         Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
    //       }
    //     });
    //   }
    // });
  }

  onPrinter() {
    // this.caracteristiqueService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
  }

  onExport() {
    // this.caracteristiqueService.getExport(this.userSession.uuid, this.filter);
  }

  onGenerateImportModel(){
    // this.directionService.generateImportModel();

  }

  onModel(){
    this.caracteristiqueService.getGenerer();
  }

  onImportation() {
    this.modalService.dismissAll();
    // this.importationService.setType(this.type);
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }

  /**
      * Open modal
      * @param content modal content
      */
      add() {
      this.openModal(CaracteristiquePlAddComponent, 'md', true, 'static', false, false, '',  {
        edit: true,
      });
      }
   
     edit(row) {
      this.openModal(CaracteristiquePlAddComponent, 'lg', true, 'static', false, false, '',  {
        edit: true,
        caracteristique :row,
        categorieP: row.categories
      });
           }
  
     show(row) {
      this.openModal(CaracteristiquePlShowComponent, 'lg', true, 'static', false, false, '',  {
        edit: true,
        caracteristique :row,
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
        this.getCaracteristique();
      }
    }, (reason) => {});
  }
}
