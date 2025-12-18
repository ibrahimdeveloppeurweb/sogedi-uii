// import { Globals } from '@shared/utils/globals';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
// import { ImportationService } from '@service/importation.service';
import { EtapeTraitement } from '@core/models/plainte/etape-traitement';
import { EtapeTraitementService } from '@core/services/plainte/etape-traitement.service';
// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';
import { EtapeTraitementAddComponent } from '../etape-traitement-add/etape-traitement-add.component';
import { EtapeTraitementShowComponent } from '../etape-traitement-show/etape-traitement-show.component';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { FilterService } from '@core/services/other/filter.service';

@Component({
  selector: 'app-etape-traitement-list',
  templateUrl: './etape-traitement-list.component.html',
  styleUrls: ['./etape-traitement-list.component.scss']
})
export class EtapeTraitementListComponent implements OnInit {

  @Input() etapes: EtapeTraitement[];
  @Input() filter: any;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  breadCrumbItems!: Array<{}>;
  filterForm!: UntypedFormGroup;
  filterCollapsed: boolean = false;
  counts = GlobalComponent.counts;
  dtOptions: any = {};
  columns: any[] = [];
  type = 'ETAPE';

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private fb: FormBuilder,
    // private importationService: ImportationService,
    private filterService: FilterService,
    private etapeService: EtapeTraitementService,
    private permissionsService: NgxPermissionsService
    ) {
      const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
      this.permissionsService.loadPermissions(permission);
    }

  ngOnInit() {
    // // this.dtOptions = Globals.dataTable;
    // this.emitter.event.subscribe((data) => {
    //   if (data.action === 'ETAPE_PLAINTE_ADD') {
    //     this.appendToList(data.payload);
    //   }
    //   if (data.action === 'ETAPE_PLAINTE_UPDATED') {
    //     this.update(data.payload);
    //   }
    // });
    this.initFilterForm();
    this.getEtape();
    this.getColumns();
    this.getBreadCrumbItems();
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['ETAPE'],
      libelle:[ null],
      ordre:[ null],
      count: [25]
    });
  }

  appendToList(row): void {
    this.etapes.unshift(row);
  }

  update(row): void {
    const index = this.etapes.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.etapes[index] = row;
    }
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      // { label: 'Paramètre', active: true },
      { label: 'etape', active: true }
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

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; 
    this.selectedRowsData = event.selectedRowsData; 
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('CARACTERISTIQUE');
  }

  /**
      * Open modal
      * @param content modal content
      */
  add() {
    this.openModal(EtapeTraitementAddComponent, 'md', true, 'static', false, false, '',  {
      edit: true,
    });
    }
 
   edit(row) {
    this.openModal(EtapeTraitementAddComponent, 'lg', true, 'static', false, false, '',  {
      edit: true,
      etape: row,
      categorieP: row.categories
    });
         }

   show(row) {
    this.openModal(EtapeTraitementShowComponent, 'lg', true, 'static', false, false, '',  {
      edit: true,
      etape: row,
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
      this.getEtape();
    }
  }, (reason) => {});
}

getEtape(){
  this.etapeService.index().subscribe((res:any) => {
    this.etapes = res;
  })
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

onPrinter() {
  // this.caracteristiqueService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
}

onFilter(){
  this.etapes = []
  this.filterService.search(this.filterForm.getRawValue(), 'Paramètre',null).subscribe(
  res => {
    this.etapes = res.data;
    // console.log(res.data,"data");
  }, err => { }
)

}
  
  printer(row): void {
  //   this.etapeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  // }

  // delete(item) {
  //   // Swal.fire({
  //   //   title: '',
  //   //   text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
  //   //   showCancelButton: true,
  //   //   showCloseButton: true,
  //   //   cancelButtonText: 'Annuler',
  //   //   confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
  //   //   confirmButtonColor: '#d33',
  //   // }).then((willDelete) => {
  //   //   if (willDelete.dismiss) {
  //   //   } else {
  //   //     this.etapeService.getDelete(item.uuid).subscribe((res: any) => {
  //   //       if (res.status === 'success') {
  //   //         const index = this.etapes.findIndex(x => x.id === item.id);
  //   //         if (index !== -1) { this.etapes.splice(index, 1); }
  //   //         Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
  //   //       }
  //   //     });
  //   //   }
  //   // });
  // }

  // onPrinter() {
  //   // this.etapeService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  // }

  // onExport() {
  //   // this.etapeService.getExport(this.userSession.uuid, this.filter);
  // }

  // onModel(){
  //   // this.etapeService.getGenerer();
  // }

  // onImportation() {
  //   // this.modalService.dismissAll();
  //   // this.importationService.setType(this.type);
  //   // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }

  // modal(component, type, size, center, backdrop) {
  //   // this.modalService.open(component, {
  //   //   ariaLabelledBy: type,
  //   //   size: size,
  //   //   centered: center,
  //   //   backdrop: backdrop
  //   // }).result.then((result: any) => { }, (reason) => { });
  // }
}
