import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { StockService } from '@core/services/ressource/stock.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { EntrepotAddComponent } from '../entrepot-add/entrepot-add.component';
import { EntrepotService } from '@core/services/moyens-generaux/entrepot.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-entrepot-list',
  templateUrl: './entrepot-list.component.html',
  styleUrl: './entrepot-list.component.scss'
})
export class EntrepotListComponent {
 delete(arg0: any) {
    throw new Error('Method not implemented.');
  }
  currentUser: any;
  filterForm!: FormGroup;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  theming = GlobalComponent.theming;
  unsubscribe: Subscription[] = [];
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  @Input() entrepots: any[];
  typeList: string = "liste";
  entrepots_detailles: any[] = [];
  filter: any;
  type: string = 'ENTREPOT'
  visible: boolean = false;
  total: number = 0
  sortiesAttente: number = 0;
  sorties: number = 0;
  categorieRow = [
    { label: 'BESOIN', value: 'BESOIN' },
    { label: 'MAINTENANCE', value: 'MAINTENANCE' }
  ];
  typeRow = [
    { label: 'ENTREPOT', value: 'ENTREPOT' }
  ];


  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private entrepotService: EntrepotService,
    private ressourceService: RessourceService,
    private permissionsService: NgxPermissionsService,
    private tokenService: TokenStorageService    
  ) {
    this.initFilterForm();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);    
  }


  ngOnInit() {
    this.getBreadCrumbItems();
    this.getEntrepot();
    this.emitter.event.subscribe((data) => {
      switch (data.action) {
        case 'STOCK_UPDATED':
        case 'STOCK_ADD':
          this.entrepotService.index().subscribe(res => { return this.entrepots = res; }, error => { });
          break;
        default:
          break;
      }
    });
  }
  onFilter() {
    this.filterService.type = this.type;
    this.filter = null
    this.entrepots = [];
    this.filterService.search(this.filterForm.getRawValue(), 'moyen/genraux/entrepot', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        this.entrepots = res.data;
        return this.entrepots;
      }, err => { })
  }
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('STOCK');
  }
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Moyens géneraux', active: true },
      { label: 'Entrepôt', active: true }
    ];
  }
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['ENTREPOT'],
      dateD: [null],
      dateF: [null],
      libelle: [null],
      ordre: [null],
      count: [25],
      user: [null]
    })
  }
  onPrinter() {
    if (this.type === 'BESOIN') {
      // this.besoinService.getPrinter('LISTE', this.userSession.uuid, this.filter);
    }
  }
  onExport() {
    if (this.type === 'BESOIN') {
      // this.besoinService.getExport(this.userSession.uuid, this.filter);
    }
  }
  onImport() {
    this.modalService.dismissAll();
    // const modalRef = this.modalService.open(ImportationComponent);
    // modalRef.componentInstance.type = this.type;
  }
  add() {
    this.modalService.dismissAll();
    this.entrepotService.edit = false;
    this.modal(EntrepotAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }



  show(row) {
    this.router.navigate(['/admin/besoins/entrepot/show/' + row.uuid]);
  }

  sortie(row) {

  }

  notifier(row) {

  }
  edit(row) {
    this.modalService.dismissAll();
    this.entrepotService.edit = true;
    this.entrepotService.setEntrepot(row)
    this.modal(EntrepotAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  getEntrepot() {
    this.isLoading = true;
    this.entrepots = [];
    this.entrepotService.index().subscribe(res => {      
      return this.entrepots = res;
    }, error => { }
    
    );
      console.log('entrepots', this.entrepots);

  }


  onSelectList(list) {
    this.typeList = list;
    if (list === 'liste') {

    } else {
      console.log('entrepots', this.entrepots)
      this.entrepots.forEach(row => {
        row.options.forEach(element => {
          let data = {
            'libelle': row.libelle,
            'code': row.code,
            'uuid': row.uuid,
            'id': row.id,
            'text': row.text,
            'selected': false,
            'type': 'BESOIN',
            'qte': element.qte,
            'stock': element.stock ? element.stock : 0,
            'designation': element.designation.libelle,
            'unite': element.designation.unite
          };
          this.entrepots_detailles.push(data);
          console.log('entrepots_detailles', this.entrepots_detailles);
        });
      })
    }
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => { });
  }
}
