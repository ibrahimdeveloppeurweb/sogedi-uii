import { FormBuilder, FormGroup, UntypedFormGroup } from '@angular/forms';
import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Stationnement } from '@core/models/parc-auto/stationnement';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { StationnementService } from '@core/services/parc-auto/stationnement.service';
import Swal from 'sweetalert2';
import { StationnementAddComponent } from '../stationnement-add/stationnement-add.component';
import { StationnementShowComponent } from '../stationnement-show/stationnement-show.component';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-stationnement-list',
  templateUrl: './stationnement-list.component.html',
  styleUrls: ['./stationnement-list.component.scss']
})
export class StationnementListComponent {
  type = "STATIONNEMENT";
  isLoading: boolean =false;
  selectedRowKeys: any[] = [];
  breadCrumbItems!: Array<{}>;
  selectedRowsData: any[] = [];
  filterForm: FormGroup;
  filter: any = null;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  filterCollapsed: boolean = false;
  @Input() isChild: boolean = false;
  @Input() stationnements: Stationnement[];
  etatRow = [
    {label: 'DISPONIBLE', value: 'DISPONIBLE'},
    {label: 'INDISPONIBLE', value: 'INDISPONIBLE'}
  ];
  typeRow = [{ label: "STATIONNEMENT", value: "STATIONNEMENT" }];
  currentUser: any;

  constructor(
    private fb: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private tokenService: TokenStorageService,
    private stationnementService: StationnementService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    this.initFilterForm();
    this.currentUser = this.tokenService.getDataToken();
    this.getBreadCrumbItems();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'STATIONNEMENT_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'STATIONNEMENT_UPDATED') {
        this.update(data.payload);
      }
    });
    this.getStationnement();
  }

  /**
   * BreadCrumbItems
   * @param type 
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'PARC-AUTO', active: true },
      { label: 'Administrations', active: true },
      { label: 'Stationnement', active: true }
    ];
  }

  getEtatBadgeColor(etat: string): string {
    switch (etat) {
      case 'ACTIF':
        return 'success';
      case 'INACTIF':
        return 'danger';
      default:
        return 'secondary';
    }
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      // type: ['STATIONNEMENT'],       // correspond à $data->name
      // name: [null],       // correspond à $data->name
      // vehicule: [null],   // paramètre optionnel $vehicule
      // dateD: [null],      // correspond à $data->dateD
      // dateF: [null],      // correspond à $data->dateF
      // code: [null],       // correspond à $data->code
      // count: [10],        // correspond à $data->count
      // ordre: ['ASC'],      // si tu veux gérer un tri côté repo plus tard
      // user: [null]  // si tu veux gérer un tri côté repo plus tard


      //

      type: ['STATIONNEMENT'],
      compagnie:[null],      
      name: [null],
      vehicule: [null],
      dateD: [null],
      dateF: [null],
      code: [null],
      count: [10],
      ordre: ['ASC'],
      user: [null]
    });
  }

  getStationnement(){
    this.stationnements=[];
    this.isLoading = true;
    this.stationnementService.index().subscribe(res =>{
      if(res) {
        this.stationnements = res;
        console.log(res)
        this.isLoading = false;
      }
    }, error => { });
  }

  // onFilter($event) {
  //   this.stationnements = [];
  //   this.isLoading = true;
  //   this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe( // ✅ endpoint correct
  //     res => {
  //       if (res && res.data) {
  //         this.stationnements = res.data;
  //         console.log('Résultat du filtre (data):', res.data); // Ajout du console.log pour voir le résultat du filtre par data
  //       }
  //       this.isLoading = false;
  //     }, err => {
  //       this.isLoading = false;
  //       console.error('Erreur de chargement du filtre', err);
  //     }
  //   );
  // }

  onFilter() {
    // this.stationnements = [];
    // this.isLoading = true;
    // this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
    //   res => {
    //     if (res && res.data) {
    //       this.stationnements = res.data;
    //     }
    //     this.isLoading = false;
    //   },
    //   err => {
    //     this.isLoading = false;
    //     console.error('Erreur lors du filtrage des stationnements', err);
    //   }
    // );
    const $event = this.filterForm.getRawValue();
     this.type = this.f['type'].value;
      this.filterService.type = this.type;
      this.filter = null;
      this.stationnements= [];
      this.filterService.search($event, 'parc/vehicule', null).subscribe(
        res => {
          this.filter = this.filterService.filter;
          this.stationnements = res.data;
          console.log('Résultat du filtre (data):', res.data); // Ajout du console.log pour voir le résultat du filtre par data
        },
        err => {}
    );
  }

  onExport() {
    this.stationnementService.export(this.currentUser.uuid, this.onFilter);
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
  }

  onPrinter() {
    // this.stationnementService.printer('LISTE', this.tokenService.getDataToken().uuid, this.filterForm.getRawValue());
    // const filterCriteria = this.filter || this.filterForm.getRawValue();
    // this.stationnementService.printer('LISTE', this.currentUser.uuid, this.filter); 
    this.stationnementService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());  
  }
  onGenerateImportModel() {
    this.stationnementService.getGenerer();
  }

  /**
      * Open modal
      * @param content modal content
      */
  add() {
    this.openModal(StationnementAddComponent, 'xl', true, 'static', false, false, '',  {
      edit: false,
    });
  }

  edit(row) {
  // this.openModal(VidangeAddComponent, 'lg', true, 'static', false, false, '',  {
  //   edit: true,
  //   categorie: row,
  //   categorieP: row.categories
  // });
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

  onDelete(stationnement: Stationnement) {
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
          this.stationnementService.delete(stationnement.uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              const index = this.stationnements.findIndex(x => x.id === stationnement.id);
              if (index !== -1) { this.stationnements.splice(index, 1); }
              Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
            }
          });
        }
      });
  }

  printerStationnement(stationnement:Stationnement): void {
    this.stationnementService.printer('SHOW', this.currentUser.uuid, stationnement.uuid);
  }

  editStationnement(row) {
    this.stationnementService.setStationnement(row);
    this.stationnementService.edit = true;
    this.modal(StationnementAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  update(row): void {
    const index = this.stationnements.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.stationnements[index] = row;
    }
  }

  appendToList(row): void {
    this.stationnements.unshift(row);
  }

  showStationnement(row) {
    this.stationnementService.setStationnement(row)
    this.modal(StationnementShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result == 'new') {
        this.stationnementService.index().subscribe(res => { return this.stationnements = res; }, error => { });
      }
    }, (reason) => { });
  }

  onResetFilterForm() {
    this.filterForm.reset();
  }

  get f() { return this.filterForm.controls; }
}
