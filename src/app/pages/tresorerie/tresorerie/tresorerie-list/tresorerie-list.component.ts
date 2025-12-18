// import { Router } from "@angular/router";
// import { environment } from "@env/environment";
import { Component, Input, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, UntypedFormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { Tresorerie } from "@core/models/tresorerie/tresorerie";
import { EmitterService } from "@core/services/extra/emitter.service";
import { TresorerieService } from "@core/services/tresorerie/tresorerie.service";
import { environment } from "@env/environment";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NgxPermissionsService } from "ngx-permissions";
import { GlobalComponent } from "src/app/global-component";
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { TresorerieAddComponent } from "../tresorerie-add/tresorerie-add.component";
import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { FilterService } from "@core/services/other/filter.service";

@Component({
  selector: 'app-tresorerie-list',
  templateUrl: './tresorerie-list.component.html',
  styleUrl: './tresorerie-list.component.scss'
})
export class TresorerieListComponent  {
  publicUrl = environment.publicUrl;
  @Input() isChild: boolean = false;
  filterCollapsed: boolean = false;
  tresoreries: Tresorerie [] = [];
  breadCrumbItems!: Array<{}>;
  isLoading: boolean =false;
  form!: UntypedFormGroup;
  currentUser: any;
  filterForm: FormGroup;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  // counts: any;
  typesRow = [
    { label: "TRESORERIE", value: "TRESORERIE" },
  ];
  annees = [];
  anneeRow = [];
  currentYear: number;
  listeTresoreries = [];


  typeTresorerie = [
    { key: "CAISSE", value: "CAISSE" },
    { key: "BANQUE", value: "BANQUE" },
  ];


  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private tokenService: TokenStorageService,
    private tresorerieService: TresorerieService,
    private permissionsService: NgxPermissionsService
  ) {
    this.getYear();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);    
  }
  

  ngOnInit() {
    this.initFilterForm();
    this.currentUser = this.tokenService.getDataToken();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'TRESORERIE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'TRESORERIE_UPDATED') {
        this.update(data.payload);
      }
    });
    this.getTresoreries();
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ["TRESORERIE"],
      tresorerie: [null],
      typeTresorerie: [null],
      exercice: [null],
      dateCreation: [null],
      dateD: [null],
      dateF: [null],
      user: [null],
      count: [10],
    })
  }

  appendToList(row): void {
    this.tresoreries.unshift(row);
  }

  update(row): void {
    const index = this.tresoreries.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.tresoreries[index] = row;
    }
  }

  getTresoreries() {
    // this.tresoreries=[];
    // this.tresorerieService.index().subscribe(res =>{
    //   if(res) {
    //     this.tresoreries = res;
    //     console.log(this.tresoreries)
    //   } 
    // }, error => { });
    this.tresorerieService.index().subscribe(res => { 
      this.tresoreries = res; 
      for (const key in this.tresoreries) {
        this.listeTresoreries.push({
          key: this.tresoreries[key].id,
          value: this.tresoreries[key].libelle
        });
      }
    }, error => { });
  }

  // onFilter($event) {
    // this.filterService.type = this.type;
    // this.filter = null;
    // this.paiements = []
    // this.tresoreries = []
    // this.filterService.search($event, "tresorerie", null).subscribe(
    //   res => {
    //     this.filter = this.filterService.filter;
    //     if (this.type === "DASHBOARD") {
    //       this.widget = res.data.widget;
    //       this.diagramme = res.data.diagramme;
    //       this.transactions = res.data.transactions;
          
    //     } else if (this.type === "TRESORERIE") {
    //       this.tresoreries = res.data;
    //       return this.tresoreries;
    //     } else if (this.type === "PAIEMENT") {
    //       this.paiements = res.data;
    //       return this.paiements;
    //     }
    //   },
    //   err => { }
    // );
  // }

  onFilter() {
      this.tresoreries = []
      this.isLoading = true;
      this.filterService.search(this.filterForm.getRawValue(), 'tresorerie', null).subscribe(
        res => {
          this.tresoreries = res.data;
          this.isLoading = false;
        },
        err => {console.log('error de chargement du filtre', err);}
      );
    }

  // onChangeLoad(view:boolean, $event) {
  //   this.type = $event;
  //   if ($event === "DASHBOARD") {
      
  //   } else if ($event === "TRESORERIE") {
  //     this.visible = false;
  //     this.categorie = true;
  //     this.designation = false;
  //     this.categorieRow = [
  //       { label: "BANQUE", value: "BANQUE" },
  //       { label: "CAISSE", value: "CAISSE" }
  //     ];
  //     this.categorieTitle = "Type de tresorerie";
  //     this.tresorerieService.getList().subscribe(res => { return this.tresoreries = res; }, error => { });
  //   } else if ($event === "PAIEMENT") {
  //     this.visible = false;
  //     this.paiementService.getList().subscribe(res => { return this.paiements = res; }, error => { });
  //   }
  // }

  // show(row) {
  //   this.router.navigate(['/admin/tresorerie/show/' + row.uuid]);
  // }

  // addPaiement() {
  //   this.modalService.dismissAll();
  //   this.modal(PaiementAddComponent, "modal-basic-title", "xl", true, "static", 'full-screen');
  // }

  // addTresorerie() {
  //   this.modalService.dismissAll();
  //   this.modal(TresorerieAddComponent, "modal-basic-title", "xl", true, "static");
  // }

  // edit(row) {
  //   this.tresorerieService.setTresorerie(row);
  //   this.tresorerieService.edit = true;
  //   this.modal(TresorerieAddComponent, "modal-basic-title", "xl", true, "static");
  // }

  // printerPlanConges(item) {
  // }

  // delete(item) {
  //   Swal.fire({
  //     title: "",
  //     text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: "Annuler",
  //     confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
  //     confirmButtonColor: "#d33"
  //   }).then(willDelete => {
  //     if (willDelete.dismiss) {
  //     } else {
  //       this.tresorerieService.getDelete(item.uuid).subscribe((res: any) => {
  //         if (res.status === "success") {
  //           const index = this.tresoreries.findIndex(x => x.id === item.id);
  //           if (index !== -1) {
  //             this.tresoreries.splice(index, 1);
  //           }
  //           Swal.fire(
  //             "",
  //             "La suppression a été éffectuée avec succès !",
  //             "success"
  //           );
  //         }
  //       });
  //     }
  //   });
  // }
  // modal(component, type, size, center, backdrop, style?) {
  //   this.modalService
  //     .open(component, {
  //       ariaLabelledBy: type,
  //       size: size,
  //       centered: center,
  //       backdrop: backdrop
  //     })
  //     .result.then(
  //       result => {
  //         if (result == "new") {
  //           this.tresorerieService.getList().subscribe(
  //             res => {
  //               return (this.tresoreries = res);
  //             },
  //             error => { }
  //           );
  //         }
  //       },
  //       reason => { }
  //     );
  // }

  // printerTresorerie(row): void {
  //   this.tresorerieService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  // }

  getYear(){
    const startYear = 2000;
    const currentYear = 2090;
    const currentYearValue = new Date().getFullYear();

    for (let year = startYear; year <= currentYear; year++) {
      this.anneeRow.push(year);
      if (year === currentYearValue) {
        this.currentYear = year;
      }
    }
    
    for (const key in this.anneeRow) {
      this.annees.push({
        key: this.anneeRow[key],
        value: this.anneeRow[key]
      });
    }
  }

  // getInputs() {
  //   return [
  //     new FormField<string>({
  //       controlType: "dropdown",
  //       key: "tresorerie",
  //       label: "Libellé de la trésorerie",
  //       top: true,
  //       multiple: false,
  //       options: this.listeTresoreries,
  //       groups: ["ALL"],
  //       value:null,
  //       column: 3
  //     }),
  //     new FormField<string>({
  //       controlType: "dropdown",
  //       key: "type_tresorerie",
  //       label: "Type de trésorerie",
  //       top: true,
  //       multiple: false,
  //       options: this.typeTresorerie,
  //       groups: ["ALL"],
  //       value:null,
  //       column: 3
  //     }),
  //     new FormField<string>({
  //       controlType: "dropdown",
  //       key: "exercice",
  //       label: "Année d'exercice",
  //       top: true,
  //       multiple: false,
  //       options: this.annees,
  //       groups: ["ALL"],
  //       value:`${this.currentYear}`,
  //       column: 3
  //     }),
  
  //     new FormField<string>({
  //       controlType: "textbox",
  //       key: 'dateCreation',
  //       type: 'date',
  //       label: 'Date de création',
  //       groups: ['ALL'],
  //       top: false,
  //       column: 3
  //     }),
  //     new FormField<string>({
  //       controlType: "textbox",
  //       key: 'dateD',
  //       type: 'date',
  //       label: 'Date de début',
  //       groups: ['ALL'],
  //       top: false,
  //       column: 3
  //     }),
  //     new FormField<string>({
  //       controlType: "textbox",
  //       key: 'dateF',
  //       type: 'date',
  //       label: 'Date de fin',
  //       groups: ['ALL'],
  //       top: false,
  //       column: 3
  //     }),
  //     new FormField<string>({
  //       controlType: "dropdown",
  //       key: 'count',
  //       label: 'Nombre',
  //       options: this.countRow,
  //       groups: ['ALL'],
  //       value: '25',
  //       top: false,
  //       column: 3
  //     }),
  //   ]
  // }
  
  // onGetFakeRapports() {
  //   return [
  //     {
  //       mois: "Janvier",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Fevrier",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Mars",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Avril",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Mai",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Juin",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Juillet",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Août",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Septembre",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Octobre",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Novembre",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     },
  //     {
  //       mois: "Décembre",
  //       annee1: { debit: 10000, credit: 2000 },
  //       annee2: { debit: 20000, credit: 3000 },
  //       annee3: { debit: 30000, credit: 4000 },
  //       total: 69000
  //     }
  //   ]
  // }

  printerTresorerie(tresorerie: Tresorerie) {
    this.tresorerieService.printer("SHOW", this.currentUser.uuid, tresorerie.uuid);
  }

  delete(tresorerie: Tresorerie) {
    
  }

  edit(row) {
    // Implémenter la logique d'édition ici, par exemple ouvrir un modal ou naviguer vers une page d'édition
    // Exemple :
    // this.router.navigate(['/pages/tresorerie/tresorerie/edit', item.uuid]);
    this.tresorerieService.setTresorerie(row);
    this.tresorerieService.edit = true;
    this.modal(TresorerieAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  show(row) {
    this.router.navigateByUrl(`/admin/finance/tresoreries/show/` + row.uuid);
  }

  

  onAdd() {
    this.openModal(TresorerieAddComponent, 'lg', true, 'static', false, false, '',  {edit: false,});
  }

  onResetFilterForm() {
    // this.filterForm.reset();
    // this.filterForm.get('count')?.setValue(25);
    // this.filterForm.get('type')?.setValue('USER');
  }

  setTresorerieUuid(uuid) {
    // Récupère la liste des trésoreries et l'affecte à la variable tresoreries
    this.tresorerieService.index().subscribe((data) => {
      this.tresoreries = data;
  });
  // this.tresorerieService.index().subscribe(res => { return this.tresoreries = res; }, error => { });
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
      if(result === 'new') {
          this.getTresoreries();
        ;
      }
    }, (reason) => {});
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result == 'new') {
        this.getTresoreries();        
      }
    }, (reason) => { });
  }

  get f() { return this.form.controls; }
}
