import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Facture } from '@core/models/tiers/facture';
import { FactureAddComponent } from '@pages/fournisseur/facture/facture-add/facture-add.component';
import { FilterService } from '@core/services/other/filter.service';
import { FactureService } from '@core/services/tiers/facture.service';
// import { ThemeOptions } from '@core/theme-options';
// import { FormField } from '@core/theme/shared/components/search/search.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-courrier-list',
  templateUrl: './courrier-list.component.html',
  styleUrls: ['./courrier-list.component.scss']
})
export class CourrierListComponent implements OnInit {
  filter: any;
  currentUser: any;
  columns: any[] = [];
  filterForm: FormGroup;
  type: string = "FACTURE";
  counts = GlobalComponent.counts;
  typeList = [
    { label: "FACTURES", value: "FACTURE" }
  ];
  factures: Facture[] = []
  breadCrumbItems: Array<{}> = [
    { label: 'Courrier', active: true }
  ];
  filterCollapsed: boolean = false;
  countRow = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" }
  ];
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  // inputs: FormField<string>[] = [
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'reference',
  //     type: 'text',
  //     label: 'N° de Référence',
  //     groups: ['FACTURE'],
  //     top: true
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'name',
  //     type: 'text',
  //     label: 'Libelle',
  //     groups: ['FACTURE'],
  //     top: true
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'dateD',
  //     type: 'date',
  //     label: 'Date de début',
  //     groups: ['FACTURE'],
  //     top: false,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'dateF',
  //     type: 'date',
  //     label: 'Date de fin',
  //     groups: ['FACTURE'],
  //     top: false,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "textbox",
  //     key: 'user',
  //     type: 'text',
  //     label: 'Créé par',
  //     groups: ['ALL'],
  //     top: false,
  //     column: 3
  //   }),
  //   new FormField<string>({
  //     controlType: "dropdown",
  //     key: 'count',
  //     label: 'Nombre',
  //     options: this.countRow,
  //     groups: ['ALL'],
  //     top: false,
  //     column: 3
  //   }),
  // ];


  constructor(
    public route: ActivatedRoute,
    private modalService: NgbModal,
    // public globals: ThemeOptions,
    private filterService: FilterService,
    private factureService: FactureService,
    private tokenService: TokenStorageService,
    private formBuilder: FormBuilder
  ) {
    // this.factureService.getList(null, null, null).subscribe((res: any) => {
    //   this.factures = res;
    // })
   }

  ngOnInit() {
    this.getColumns();
    const permission = this.tokenService.getPermissionToken();
    this.currentUser = this.tokenService.getDataToken();
    this.initFilterForm();
  }

  // Filtres
  

  onChangeLoad(type: string): void {
    this.type = type;
    if(type === 'FACTURE'){
      // this.factureService.getList(null, null, null).subscribe((res: any) => {
      //   this.factures = res;
      // })
    }else if(type === 'COURRIER'){
      console.log(type)
    }
  }

  // Initialisation du formulaire de filtre
  initFilterForm(): void {
    this.filterForm = this.formBuilder.group({
      type: ['FACTURE'],
      reference: [null],
      libelle: [null],
      dateD: [null],
      dateF: [null],
      // debut: [null],
      // fin: [null],
      create: [null],
      count: [25],
    });
  }
  getFactures() {
    this.factureService.index(null, null, null).subscribe((res: any) => {
      this.factures = res;
    });
  }

  // onFilter($event) {
  //   // this.filterService.type = this.type;
  //   // this.filter = null
  //   // this.factures = []
  //   // this.filterService.search($event, 'tiers', null).subscribe(
  //   //   res => {
  //   //     this.filter = this.filterService.filter
  //   //     if(this.type === 'FACTURE'){
  //   //       this.factures = res.data;
  //   //       return this.factures;
  //   //     }
  //   // }, err => { })
  // }

  onFilter() {
    this.filterService.type = this.type;
    this.filter = null;
    this.factures = [];
    this.filterService.search(this.filterForm.getRawValue(), 'tiers', this.currentUser.agent).subscribe(
      (res:any) => {
        this.filter = this.filterService.filter;
        if(this.type === 'FACTURE'){
          this.factures = res.data;
        }
        console.log('Filtres appliqués:', res);
        return this.factures;
      }, 
      (err) => {
        console.error('Erreur lors du filtrage:', err);
        return [];
      }
    );
  }

  // add(type: string){
  //   if(type === 'FACTURE'){
  //     this.modalService.dismissAll();
  //     this.factureService.edit = false
  //     //this.fournisseurService.uuid = this.route.snapshot.params.id
  //     this.modal(FactureAddComponent, "modal-basic-title", "lg", true, "static", "full-screen")
  //   }else if(type === 'COURRIER'){

  //   }
  // }

  onAdd() {
    this.openModal(FactureAddComponent, 'lg', true, 'static', false, false, '', { edit: false })
  }

  modal(component, type, size, center, backdrop, style?){
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(result => {
        })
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
        this.getFactures();
      }
    }, (reason) => {});
  }
  
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
    this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
  }

  getColumns() {
    return this.columns = [
      { name: 'nom', caption: "Nom", datatype: 'string', alignment: "left" },
      { name: 'description', caption: "Description", datatype: 'string', alignment: "left" },
      { name: 'createdAt', caption: "Date de création", datatype: 'datetime', alignment: "left" }
    ]
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }
  onExport() {}

  onPrinter() {
    
  }

  show(uuid) {
    //   this.router.navigate(['/admin/rh/mission/show/' + uuid]);
  }
  edit(uuid) {
  //   this.missionService.uuid = uuid;
  //   this.missionService.edit = true;
  //   this.modal(MissionAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen');
  }

  onResetFilter(): void {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    // this.loadMissions();
  }

}
