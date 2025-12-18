import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { EmitterService } from '@core/services/extra/emitter.service';
import { VidangeService } from '@core/services/parc-auto/vidange.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { VidangeAddComponent } from '../vidange-add/vidange-add.component';
import { VidangeShowComponent } from '../vidange-show/vidange-show.component';
import { NgxPermissionsService } from 'ngx-permissions';
import { Vidange } from '@core/models/parc-auto/vidange';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { FilterService } from '@core/services/other/filter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-vidange-list',
  templateUrl: './vidange-list.component.html',
  styleUrls: ['./vidange-list.component.scss']
})
export class VidangeListComponent implements OnInit {

  @Input() isChild: boolean = false;
  filterCollapsed: boolean = false;
  filter: any;
  // isLoading: boolean = false;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  filterForm!: UntypedFormGroup;
  isTableView: boolean = false;
  selectedRowsData: any[] = [];
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  isLoading: boolean =false;
  etatRow = [
    {label: 'DISPONIBLE', value: 'DISPONIBLE'},
    {label: 'INDISPONIBLE', value: 'INDISPONIBLE'}
  ];
  @Input() vidanges: Vidange[];
  type = "VIDANGE";
  currentUser: any;
  typeRow = [{ label: "VIDANGE", value: "VIDANGE" }];
  dtOptions: any = {};

  constructor(
    private fb: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private vidangeService: VidangeService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
    this.initFilterForm();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'VIDANGE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'VIDANGE_UPDATED') {
        this.update(data.payload);
      }
    });
    this.getVindange();
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['VIDANGE'],
      numvidange: [null],
      numvignette: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      ordre: ['ASC'],
      count: [10],
      // annee: [null],
      // autre: [null],
      // categorie: [null],
      // code: [null],
      // count: [10],
      // dateD: [null],
      // dateF: [null],
      // designation: [null],
      // etat: [null],
      // label: [null],
      // libelle: [null],
      // name: [null],
      // ordre: ["ASC"],
      // type: ["VIDANGE"],
      // user: [null],
      // uuid: [null],
    });
  }

  getVindange(){
    this.vidanges = [];
      this.isLoading = true;
      this.vidangeService.index().subscribe((res) => {
        if(res) {
          this.vidanges = res;
          console.log(res)
          this.isLoading = false;
        } 
      }, error => { });
  }

  appendToList(row): void {
    this.vidanges.unshift(row);
  }
  update(row): void {
    const index = this.vidanges.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.vidanges[index] = row;
    }
  }
  showVidange(row) {
    this.vidangeService.setVidange(row)
    this.modal(VidangeShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  editVidange(row) {
    this.vidangeService.setVidange(row);
    this.vidangeService.edit = true;
    this.modal(VidangeAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  printerVidange(vidange: Vidange): void {
    this.vidangeService.printer('SHOW', this.currentUser.uuid, vidange.uuid);
  }
//   delete(item?) {
//     Swal.fire({
//       title: '',
//       text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
//       type: 'warning',
//       showCancelButton: true,
//       showCloseButton: true,
//       cancelButtonText: 'Annuler',
//       confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
//       confirmButtonColor: '#d33',
//     }).then((willDelete) => {
//       if (willDelete.dismiss) {
//       } else {
//         this.vidangeService.getDelete(item.uuid).subscribe((res: any) => {
//           if (res.status === 'success') {
//             const index = this.vidanges.findIndex(x => x.id === item.id);
//             if (index !== -1) { this.vidanges.splice(index, 1); }
//             Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
//           }
//         });
//       }
//     });
//   }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result == 'new') {
        this.vidangeService.index().subscribe(res => { return this.vidanges = res; }, error => { });
      }
    }, (reason) => { });
  }

  onDelete(vidange: Vidange) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Supprimer",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          this.vidangeService.delete(vidange.uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              const index = this.vidanges.findIndex(x => x.id === vidange.id);
              if (index !== -1) { this.vidanges.splice(index, 1); }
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
    this.vidangeService.export(this.currentUser.uuid, this.onFilter);
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
    // this.vidangeService.import(this.currentUser.uuid);
    console.log("Importing vidange data...");
  }

  onCreate() {
    
  }

  onPrinter() {
    // this.vidangeService.printer('LISTE',  this.currentUser.uuid, this.onFilter);
    this.vidangeService.printer('LISTE', this.currentUser.uuid, this.filter);
    console.log("data filter:",this.filter);   
  }

  onGenerateImportModel(){
    // this.directionService.generateImportModel()
  }

  /**
      * Open modal
      * @param content modal content
      */
      add() {
        this.openModal(VidangeAddComponent, 'xl', true, 'static', false, false, '',  {
          edit: false,
        });
      }

      edit(row) {
      this.openModal(VidangeAddComponent, 'lg', true, 'static', false, false, '',  {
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
        ;
      }
    }, (reason) => {});
  }

  onFilter($event) {
  this.filterService.type = this.type;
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
  // this.vidanges = []
  // this.isLoading = true;
  // this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule',null).subscribe(
  // res => {
  //   this.vidanges = res.data;
  //   this.isLoading = false;
  // }, err => { console.log('error de chargement du filtre', err); }
  this.vidanges = []
  this.isLoading = true;
  this.filterService.search($event, 'parc/vehicule',null).subscribe(
  res => {
    if (this.type === 'VIDANGE') {
      this.vidanges = res.data;
      this.etatRow = [
        {label: 'DISPONIBLE', value: 'DISPONIBLE'},
        {label: 'INDISPONIBLE', value: 'INDISPONIBLE'}
      ];
    }
    this.isLoading = false;
  }, err => { 
    this.isLoading = false;
    console.log('Erreur de chargement du filtre', err); 
  }
)
}

  // onFilter() {
  //   this.vidanges = []
  //   this.isLoading = true;
  //   this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
  //     res => {
  //       this.vidanges = res.data;
  //       this.isLoading = false;
  //     },
  //     err => {console.log('error de chargement du filtre', err);}
  //   );
  // }

  onResetFilterForm() {
    this.filterForm.reset();
    // this.onFilter($event);
  }

  // onPrinterList() {
  //   // this.congeService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
  // }

  // onAdd() {
  //   // this.openModal(CongesAddComponent, 'xl', true, 'static', false, false, '', { edit: false })
  // }
}
