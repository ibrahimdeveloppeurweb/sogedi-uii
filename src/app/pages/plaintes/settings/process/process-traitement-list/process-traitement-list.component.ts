import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ProcessTraitement } from '@core/models/plainte/process-traitement';
import { ImportationService } from '@core/services/other/importation.service';
import { ProcessTraitementService } from '@core/services/plainte/process-traitement.service';
import { ProcessTraitementAddComponent } from '../process-traitement-add/process-traitement-add.component';
import { ProcessTraitementShowComponent } from '../process-traitement-show/process-traitement-show.component';

@Component({
  selector: 'app-process-traitement-list',
  templateUrl: './process-traitement-list.component.html',
  styleUrls: ['./process-traitement-list.component.scss'],
  providers: [DatePipe]
})
export class ProcessTraitementListComponent implements OnInit {

  @Input() process: ProcessTraitement[];
  @Input() filter: any;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  breadCrumbItems!: Array<{}>;
  filterForm!: UntypedFormGroup;
  filterCollapsed: boolean = false;
  counts = GlobalComponent.counts;
  columns: any[] = [];
  // userSession = Globals.user
  dtOptions: any = {};
  type = 'PROCESS';

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private filterService: FilterService,
    private importationService: ImportationService,
    private processService: ProcessTraitementService,
    private permissionsService: NgxPermissionsService
    ) {
      const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
      this.permissionsService.loadPermissions(permission);
    }

  ngOnInit() {
    this.initFilterForm();
    this.getProcess();
    this.getColumns();
    this.getBreadCrumbItems();
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['PROCESS'],
      libelle:[ null],
      ordre:[ null],
      count: [25]
    });
  }

  getProcess(){
    this.processService.index().subscribe((res:any) => {
      this.process = res;
      console.log(this.process);
    })
  }

  getColumns() {
    return this.columns = [
      { 
        dataField: 'categorie', 
        caption: "Categorie", 
        datatype: 'string', 
        alignment: "left" ,
        calculateCellValue: (row: any) =>
          row.categorie ? `${row.categorie.libelle}` : 'PAS ENCORE ATTRIBUE'
      },
      {
        dataField: 'processes',
        caption: "Processes", 
        datatype: 'string',
        alignment: "left",
        height: 400,
        calculateCellValue: (row: any) => {
          if (!row.optionProcesses || row.optionProcesses.length === 0) {
            return 'PAS ENCORE ATTRIBUE';
          }
          return row.optionProcesses
            .sort((a, b) => a.niveau - b.niveau)
            .map(op => `Niveau ${op.niveau}: ${op.etape.libelle}`)
            .join(' | ');
        }
      },
      {
        dataField: 'creation',
        caption: "Crée le",
        datatype: 'string',
        alignment: "left",
        calculateCellValue: (row: any) =>
          row.createdAt ? this.datePipe.transform(row.createdAt, "d MMMM y 'à' h:mm:ss", '', 'fr-FR') : '—'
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

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      // { label: 'Paramètre', active: true },
      { label: 'process', active: true }
    ];
  }

  appendToList(row): void {
    this.process.unshift(row);
  }

  update(row): void {
    const index = this.process.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.process[index] = row;
    }
  }

  // add() {
  //   this.modalService.dismissAll();
  //   this.processService.edit = false;
  //   this.modal(ProcessTraitementAddComponent, 'modal-basic-title', 'lg', true, 'static');
  // }

  // show(row) {
  //   this.processService.setProcess(row)
  //   this.modal(ProcessTraitementShowComponent, 'modal-basic-title', 'md', true, 'static')
  // }
  // edit(row) {
  //   this.processService.setProcess(row);
  //   this.processService.edit = true;
  //   this.modal(ProcessTraitementAddComponent, 'modal-basic-title', 'md', true, 'static');
  // }

  /**
      * Open modal
      * @param content modal content
      */
  add() {
    this.openModal(ProcessTraitementAddComponent, 'lg', true, 'static', false, false, '',  {
      edit: true,
    });
    }
 
   edit(row) {
    this.openModal(ProcessTraitementAddComponent, 'lg', true, 'static', false, false, '',  {
      edit: true,
      process: row, 
      categorieP: row.categories
    });
   }

   show(row) {
    this.openModal(ProcessTraitementShowComponent, 'lg', true, 'static', false, false, '',  {
      edit: true,
      process: row, 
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
        this.getProcess();
      }
    }, (reason) => {});
  }

  printer(row): void {
    // this.processService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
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
    //     this.processService.getDelete(item.uuid).subscribe((res: any) => {
    //       if (res.status === 'success') {
    //         const index = this.process.findIndex(x => x.id === item.id);
    //         if (index !== -1) { this.process.splice(index, 1); }
    //         Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
    //       }
    //     });
    //   }
    // });
  }

  onPrinter() {
    // this.processService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }

  onExport() {
    // this.processService.getExport(this.userSession.uuid, this.filter);
  }

  onModel(){
    this.processService.getGenerer();
  }

  onImportation() {
    this.modalService.dismissAll();
    this.importationService.setType(this.type);
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PROCESS');
  }

  onFilter(){
    this.process = []
    this.filterService.search(this.filterForm.getRawValue(), 'Paramètre',null).subscribe(
    res => {
      this.process = res.data;
      // console.log(res.data,"data");
    }, err => { }
  )
  
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
  }
  
  onGenerateImportModel(){
    // this.directionService.generateImportModel();
  
  }
  

  // modal(component, type, size, center, backdrop) {
  //   this.modalService.open(component, {
  //     ariaLabelledBy: type,
  //     size: size,
  //     centered: center,
  //     backdrop: backdrop
  //   }).result.then((result: any) => { }, (reason) => { });
  // }

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; 
    this.selectedRowsData = event.selectedRowsData; 
  }

}
