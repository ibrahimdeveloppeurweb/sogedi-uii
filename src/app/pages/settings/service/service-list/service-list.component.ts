import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Service } from '@core/models/setting/service';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { FilterService } from '@core/services/other/filter.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ServiceService } from '@core/services/setting/service.service';
import { ServiceAddComponent } from '../service-add/service-add.component';
import { ImportComponent } from '@shared/components/import/import.component';
import { ServiceShowComponent } from '../service-show/service-show.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.component.html',
  styleUrl: './service-list.component.scss'
})
export class ServiceListComponent implements OnInit{

  currentUser: any;
  filter:any;
  isTableView: any;
  columns: any[] = [];
  earchTerm: string = '';
  service: Service[] = [];
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
        
  constructor(
    private modalService:NgbModal,
    private filterService: FilterService,
    private serviceService: ServiceService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {
      this.initFilterForm();
      const permission = this.tokenService.getPermissionToken();
      this.permissionsService.loadPermissions(permission);
      this.currentUser = this.tokenService.getDataToken();
    }   
  ngOnInit(): void {
    this.getService();
    this.getColumns();
    this.getBreadCrumbItems();
  
  }     
  /**
    * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Paramètre', active: true },
      { label: 'Service', active: true }
    ];
  }
      
  initFilterForm(){
    this.filterForm = this.formBuilder.group({
      type:[ 'SERVICE'],
      libelle:[ null],
      adjoint:[ null],
      chef:[ null],
      direction:[ null],
      categorie:[ null],
      ordre:[ null],
      count:[ 25],
    })
      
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
        dataField: 'departement', 
        caption: "Département", 
        datatype: 'string', 
        alignment: "left",
        calculateCellValue: (row:any)=>
          row.departement ?`${row.departement.libelle}`:'-'
      },

      { 
        dataField: 'chef', 
        caption: "Chef", 
        datatype: 'string', 
        alignment: "left",
        calculateCellValue: (row:any)=>
          row.chef ?`${row.chef.title}`:'-'
      }
    ]
  }
          
  /**
  * Open modal
  * @param content modal content
  */
  add() {
      this.openModal(ServiceAddComponent, 'lg', true, 'static', false, false, '',  {
      edit: true,
            
    });
  }
         
  edit(service:Service) {
    this.openModal(ServiceAddComponent, 'lg', true, 'static', false, false, '',  { edit: true, service: service });
  }
        
  show(service: Service) {
    this.openModal(ServiceShowComponent, 'lg', true, 'static', false, false, '',  { service: service});
  }
  
  handleSelectionChange(event: any) {
     this.selectedRowKeys = event.selectedRowKeys;this.selectedRowsData = event.selectedRowsData; 
  }
        
  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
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
        this.getService();
      }
    }, (reason) => {});
  }
  getService(){
    this.serviceService.index(null, null,null).subscribe((res:any) => {
      this.service = res;
    })
  }
  onPrinter() {
    this.serviceService.printer('LISTE',  this.currentUser.uuid, this.filter);
  }
            
  printerFonction(row): void {
    this.serviceService.printer('SHOW', this.currentUser.uuid, row.uuid);
   }
          
  onGenerateImportModel(){
    this.serviceService.generateImportModel();
    
  }
              
  onImport() {
      this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'SERVICE' })
  }
              
  onExport() {
    this.serviceService.export('LISTE', this.currentUser.uuid);
  }
    
  onFilter(){
    this.service= []
    this.filterService.search(this.filterForm.getRawValue(), 'parametre',null).subscribe(
      res => {
        this.service = res.data;
      }, err => { }
    )
      
  }
      
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('SERVICE');
  }
        
  ngOnDestroy(): void {
              
  
  }     



}
