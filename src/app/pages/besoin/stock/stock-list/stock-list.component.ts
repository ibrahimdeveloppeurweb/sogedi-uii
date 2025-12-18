import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';

import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { StockAddComponent } from '../stock-add/stock-add.component';
import { GlobalComponent } from 'src/app/global-component';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { StockService } from '@core/services/moyens-generaux/stock.service';


@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.scss']
})
export class StockListComponent implements OnInit {
  delete(arg0: any) {
    throw new Error('Method not implemented.');
  }
  currentUser: any;
  filterForm!: FormGroup;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = true;
  theming = GlobalComponent.theming;
  unsubscribe: Subscription[] = [];
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  @Input() stocks: any[];
  typeList: string = "liste";
  stocks_detailles: any[] = [];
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
    private stockService: StockService,
    private ressourceService: RessourceService,
    private permissionsService: NgxPermissionsService,
  ) {
    this.initFilterForm();
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }


  ngOnInit() {
    this.getBreadCrumbItems();
    this.getStock();
    this.emitter.event.subscribe((data) => {
      switch (data.action) {
        case 'STOCK_UPDATED':
        case 'STOCK_ADD':
          this.stockService.index().subscribe(res => { return this.stocks = res; }, error => { });
          break;
        default:
          break;
      }
    });
  }
  onFilter() {
    this.filterService.type = this.type;
    this.filter = null
    this.stocks = [];
    this.filterService.search(this.filterForm.getRawValue(), 'moyen-generaux/stock', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        this.stocks = res.data;
        return this.stocks;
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
    // this.stockService.edit = false;
    this.modal(StockAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }



  show(row) {
    this.router.navigate(['/admin/besoins/stock/show/' + row.uuid]);
  }

  sortie(row) {

  }

  notifier(row) {

  }
  edit(row) {
    this.modalService.dismissAll();
    this.stockService.edit = true;
    this.modal(StockAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  getStock() {
    this.isLoading = true;
    this.stocks = [];
    this.stockService.index().subscribe(res => {
      res.forEach((element: any) => {
        element.sortieMs.forEach(row => {
          if (row.etat === 'ATTENTE') {
            this.sortiesAttente += 1
          }
        });
        this.sorties += element.sortieMs.length
      });

      return this.stocks = res;
    }, error => { }
    );
  }


  onSelectList(list) {
    this.typeList = list;
    if (list === 'liste') {

    } else {
      console.log('stocks', this.stocks)
      this.stocks.forEach(row => {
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
          this.stocks_detailles.push(data);
          console.log('stocks_detailles', this.stocks_detailles);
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
