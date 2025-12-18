import { Primature } from '@core/models/tiers/primature';
import { Component, Input, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormField } from '@shared/components/search/search.component';
// import { Globals } from '@core/theme/shared/utils/globals';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FilterService } from '@core/services/other/filter.service';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FournisseurAddComponent } from '../fournisseur-add/fournisseur-add.component';
import { DemandeAddComponent } from '../../demande/demande-add/demande-add.component';
import { DemandePrix } from '@core/models/tiers/demande-prix';
import { Bailleur } from '@core/models/tiers/bailleur';
import { BailleurService } from '@core/services/tiers/bailleur.service';
// import { ImportationComponent } from '@core/components/importation/importation.component';
import { PagdsAddComponent } from '../../pagds/pagds-add/pagds-add.component';
import { PrimatureAddComponent } from '../../primature/primature-add/primature-add.component';
import { PagdsService } from '@core/services/tiers/pagds.service';
import { PrimatureService } from '@core/services/tiers/primature.service';
import { AuditeurAddComponent } from '../../auditeur/auditeur-add/auditeur-add.component';
import { AuditeurService } from '@core/services/tiers/auditeur.service';
import { environment } from '@env/environment';
// import { FormField } from '@core/theme/shared/components/search/search.component';
import { CorpsMetierService } from '@core/services/tiers/corps-metier.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { CommandeService } from '@core/services/tiers/commande.service';
import { FactureService } from '@core/services/tiers/facture.service';
import { Facture } from '@core/models/tiers/facture';
import { Commande } from '@core/models/tiers/commande';
import { GlobalComponent } from 'src/app/global-component';
import { UntypedFormGroup } from '@angular/forms';
import { F } from '@fullcalendar/core/internal-common';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-fournisseur-list',
  templateUrl: './fournisseur-list.component.html',
  styleUrls: ['./fournisseur-list.component.scss']
})
export class FournisseurListComponent implements OnInit {

  @Input() isChild: boolean = false;
    currentUser: any;
    isLoading: boolean =false;
    breadCrumbItems!: Array<{}>;
    filterCollapsed: boolean = false;
    counts = GlobalComponent.counts;
    theming = GlobalComponent.theming;
    filterForm!: UntypedFormGroup;
    isTableView: boolean = true;
    selectedRowKeys: any[] = [];
    selectedRowsData: any[] = [];
    isdeleteView: boolean = false;
    columns: any[] = [];
    filter: any;
    titleHeading : string = "Tiers"
    etatTitle: string = "Type de tiers";
    titleDescription: string = "Liste des tiers"
    devis: any[] = [];
    bailleurs: Bailleur[] = [];
    primatures: Primature[] = [];
    demandes: DemandePrix[] = [];
    factures: Facture[] = [];
    commandes: Commande[] = [];
    labelEtat: boolean = true;
    libelleEtat: boolean = false;
    labelTitle: string = "Année";
    type: string = "FONCTIONNEMENT";
    fournisseurs: Fournisseur[] = [];
    libelleTitle: string = "Crée par";
    nameTitle= "Raison social / Nom & prénom(s)"
    categorieTitle: string = "Nature du tiers";
//   // dtOptions: any = Globals.dataTable;
//   // userSession = Globals.user;
    env = environment.production;
  typeRow = [
    { label: "TIERS", value: "FONCTIONNEMENT" },
    { label: "LISTE ROUGE", value: "BLACKLIST" },
    { label: "DOSSIERS COMPLETS", value: "COMPLET" },
    { label: "DOSSIERS INCOMPLETS", value: "INCOMPLET" },
    { label: "DEMANDE DE COTATION", value: "QUOTATION" },
    { label: "DEVIS", value: "DEVIS" },
    { label: "BONS DE COMMANDE", value: "COMMANDE" },
    { label: "FACTURES", value: "FACTURE" },
  ];
  // etatRow = [
  //   {label: 'INACTIF', value: 'INACTIF'},
  //   {label: 'ACTIF', value: 'ACTIF'},
  // ];
  categorieRow = [
    { label: 'PARTICULIER', value: 'PARTICULIER' },
    { label: 'ENTREPRISE', value: 'ENTREPRISE' },
  ];

  groupeRow = [
    { label: 'Fournisseur', value: 'FOURNISSEUR' },
    { label: 'Prestataire', value: 'PRESTATAIRE' }
  ];

  anneeRow = [];

  /**
 * Définir les breadcrumbs
 */
  getBreadCrumbItems(): void {
    this.breadCrumbItems = [
      { label: "Moyens_généraux", active: true },
      { label: "Tiers", active: true },
      { label: "tiers", active: true },
    ];
  }

  currentYear: any;
  metiers = [];

  //   metiers = [];
  //   filterData: any;
  //   filterData: any;

  //   tauxR = 0;

  countRow = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" }
  ];

  inputs: FormField<string>[] = [
    new FormField<string>({
      controlType: "textbox",
      key: 'reference',
      type: 'text',
      label: 'N° de Référence',
      groups: ['QUOTATION', 'DEVIS'],
      top: true
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'name',
      type: 'text',
      label: 'Raison sociale / Nom & prénom(s)',
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET'],
      top: true,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'name',
      type: 'text',
      label: 'Libellé',
      groups: ['QUOTATION', 'DEVIS'],
      top: true
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'nature',
      label: 'Nature du tiers',
      options: [
        { key: "PARTICULIER", value: "PARTICULIER" },
        { key: "ENTREPRISE", value: "ENTREPRISE" }
      ],
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET'],
      top: true,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'typeTiers',
      label: 'Type de tiers',
      options: [
        { key: "Fournisseur", value: "FOURNISSEUR" },
        { key: "Prestataire", value: "PRESTATAIRE" }
      ],
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET'],
      top: true,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'corpsM',
      label: 'Corps de métier',
      top: false,
      multiple: true,
      options: this.metiers,
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET'],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: 'annee',
      label: 'Année',
      multiple: true,
      options: this.anneeRow,
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateD',
      type: 'date',
      label: 'Date de début',
      groups: ['QUOTATION', 'DEVIS'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateF',
      type: 'date',
      label: 'Date de fin',
      groups: ['QUOTATION', 'DEVIS'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'user',
      type: 'text',
      label: 'Créé par',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'count',
      label: 'Nombre',
      options: this.countRow,
      groups: ['ALL'],
      top: false,
      column: 3
    }),
  ];


  constructor(
    public router: Router,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private pagdsService: PagdsService,
    private anneeService: AnneeService,
    private filterService: FilterService,
    private factureService: FactureService,
    private devisService: DevisTiersService,
    private bailleurService: BailleurService,
    private auditeurService: AuditeurService,
    private commandeService: CommandeService,
    private tokenService: TokenStorageService,
    private primatureService: PrimatureService,
    private demandeService: DemandeCotationService,
    private fournisseurService: FournisseurService,
    private corpsMetierService: CorpsMetierService
  ) {
    this.currentYear = (new Date()).getFullYear();
    this.currentYear = null;
    this.fournisseurService.index(null, this.type, this.currentYear, null).subscribe(res => {
      this.fournisseurs = res
      this.fournisseurs.forEach(item => {
        if(!item.origin || item.origin == '' || item.origin == null || item.origin == undefined) item.origin = 'SIG'
      });
    }, error => {});
    this.getFilterData();
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
    this.getColumns();
    this.getBreadCrumbItems();
    this.getTiers();
    const id = this.route.snapshot.paramMap.get('id');
    // if (id === 'new') {
    //   // Mode ajout
    // } else {
    //   // Mode édition
    // }
    this.emitter.event.subscribe((data) => {
      if (data.action === 'FOURNISSEUR_ADD') {
        this.appendToListTier(data.payload);
      }
      if (data.action === 'FOURNISSEUR_UPDATED') {
        this.updateTier(data.payload);
      }
    });
  }

    appendToListTier(row): void {
      this.fournisseurs.unshift(row);
  }
  updateTier(row): void {
    const index = this.fournisseurs.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.fournisseurs[index] = row;
    }
    this.emitter.event.subscribe((data) => {
      if (data.action === 'FOURNISSEUR_ADD') {
        this.appendToListTier(data.payload);
      }
      if (data.action === 'FOURNISSEUR_UPDATED') {
        this.updateTier(data.payload);
      }
    });
  }
// appendToListTier(row): void {
//       this.fournisseurs.unshift(row);
//   }
//   updateTier(row): void {
//     const index = this.fournisseurs.findIndex(x => x.uuid === row.uuid);
//     if (index !== -1) {
//       this.fournisseurs[index] = row;
//     }
//   }
  getTiers(){
    this.fournisseurs = [];
    this.isLoading = true;
    this.fournisseurService.index().subscribe((res) => {
        if(res) {
        this.fournisseurs = res;
        console.log(res)
        this.isLoading = false;
      }
    }, error => { });
  }

  getColumns() {
    return this.columns = [
      { name: 'code', dataField: 'code', caption: "Code", datatype: 'string', alignment: "left" },
      { name: 'nom', dataField: 'nom', caption: "Nom et prénons", datatype: 'string', alignment: "left" },
      { name: 'email', dataField: 'email', caption: "Email", datatype: 'string', alignment: "left" },
      { name: 'contact', dataField: 'contact', caption: "Contact", datatype: 'string', alignment: "left" },
      { name: 'type', dataField: 'type', caption: "Type", datatype: 'string', alignment: "left" },
      { name: 'groupe', dataField: 'groupe', caption: "Groupe", datatype: 'string', alignment: "left" },
      // { name: 'origin', dataField: 'origin', caption: "Enregistré depuis", datatype: 'string', alignment: "left" }
    ]
  }

  /**
   * Retourne l'URL de l'avatar en fonction du type et du sexe du fournisseur passé en paramètre.
   * @param fournisseur Le fournisseur pour lequel retourner l'avatar.
   */
    AvatarUrl(fournisseur: any): string {
    if (!fournisseur) {
      return 'assets/images/avatars/avatar-default.png';
    }

    if (fournisseur.type === 'PARTICULIER') {
      return fournisseur.civilite === 'Mr'
        ? 'assets/images/avatars/avatar.png'
        : 'assets/images/avatars/avatar-femme.png';
    }

    return 'assets/images/avatars/morale.jpg';
  }

  onFilter($event) {
    if(this.type == 'BLACKLIST' || this.type == 'COMPLETS'|| this.type == 'INCOMPLETS') {
      $event.type = 'FONCTIONNEMENT';
      $event.state = this.type;
      this.type = 'FONCTIONNEMENT';
      this.filterService.type = this.type;
    }

    this.filterService.type = this.type;
    this.filter = null
    this.fournisseurs = []
    this.demandes = []
    this.primatures = []
    this.filterService.search($event, 'tiers', null).subscribe(
      res => {
        this.filter = this.filterService.filter;
        if (
          this.type === 'FONCTIONNEMENT' ||
          this.type === 'BLACKLIST' ||
          this.type === 'COMPLET' ||
          this.type === 'INCOMPLET'
        ) {
          this.fournisseurs = res && res.data ? res.data : [];
          this.fournisseurs.forEach(item => {
            if (!item.origin || item.origin === '' || item.origin == null) {
              item.origin = 'SIG';
            }
          });
        } else if (this.type === 'QUOTATION') {
          this.demandes = res && res.data ? res.data : [];
        }
      }, err => { })
  }
  onChangeLoad($event) {
    this.type = $event
    if($event === 'FONCTIONNEMENT' || $event === 'BLACKLIST' || $event === 'COMPLET' || $event === 'INCOMPLET'){
      let state = null;
      if($event === 'BLACKLIST' || $event === 'COMPLET' || $event === 'INCOMPLET') {
        this.type = 'FONCTIONNEMENT'
        state = $event
      }
      this.fournisseurs = [];
      //this.libelleEtat = false;
      this.categorieRow = [
        { label: 'PARTICULIER', value: 'PARTICULIER' },
        { label: 'ENTREPRISE', value: 'ENTREPRISE' },
      ];
      this.fournisseurService.index(null, this.type, this.currentYear, state).subscribe(res => {
        this.fournisseurs = res
        this.fournisseurs.forEach(item => {
          //item.tauxR = this.tauxRemplissage(item)
          if(!item.origin || item.origin == '' || item.origin == null || item.origin == undefined) item.origin = 'SIG'
        });
      }, error => {});
      // this.fournisseurService.getList(null, 'FONCTIONNEMENT').subscribe(res => { return this.fournisseurs = res; }, error => {});
    } else if($event === 'QUOTATION'){
      this.titleDescription = "Liste des demandes de cotation"
      this.demandes = [];
      this.nameTitle = "Libellé";
      this.libelleEtat = false;
      this.labelEtat = false;
      this.categorieTitle;
      this.categorieRow = [];
      // this.demandeService.getList(null).subscribe(res => { return this.demandes = res; }, error => {});
    } else if($event === 'DEVIS'){
      this.titleDescription = "Liste des devis"
      this.demandes = [];
      this.nameTitle = "Raison social / Nom & prénom(s)";
      this.libelleEtat = false;
      this.labelEtat = false;
      this.categorieTitle;
      this.categorieRow = [];
      // this.devisService.getList(null).subscribe(res => { return this.devis = res; }, error => {});
    }else if($event === 'COMMANDE'){
      this.titleDescription = "Liste des bons de commande"
      this.commandes = [];
     
      // this.commandeService.getList(null).subscribe(res => { return this.commandes = res; }, error => {});
    }else if($event === 'FACTURE'){
      this.titleDescription = "Liste des factures"
      this.factures = [];
      // this.factureService.getList(null, null, null).subscribe(res => { return this.factures = res; }, error => {});
    }
    
  }


//   // addDemandePrix() {
//   //   this.modalService.dismissAll();
//   //   this.demandeService.edit = false;
//   //   this.demandeService.setOrigin('MAIN');
//   //   this.modal(DemandeAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   // }
//   // addFournisseur() {
//   //   this.modalService.dismissAll();
//   //   this.fournisseurService.edit = false;
//   //   this.modal(FournisseurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   // }
//   // addPagds() {
//   //   this.modalService.dismissAll();
//   //   this.pagdsService.edit = false;
//   //   this.modal(PagdsAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   // }
//   // addPrimature() {
//   //   this.modalService.dismissAll();
//   //   this.primatureService.edit = false;
//   //   this.modal(PrimatureAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   // }
//   // addBailleur() {
//   //   this.modalService.dismissAll();
//   //   this.bailleurService.edit = false;
//   //   this.modal(BailleurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   // }
//   // addAuditeur() {
//   //   this.modalService.dismissAll();
//   //   this.auditeurService.edit = false;
//   //   this.modal(AuditeurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   // }
//   showFournisseur(row) {
//     this.fournisseurService.setFournisseur(row);
//     if (row.tiersType === 'FONCTIONNEMENT') {
//       this.router.navigate(['/admin/fournisseur/show/FONCTIONNEMENT/' + row.uuid]);
//     } else {
//       this.router.navigate(['/admin/fournisseur/show/MOD/' + row.uuid]);
//     }
//   }
//   editFournisseur(row) {
//     this.fournisseurService.edit = true;
//     this.fournisseurService.setFournisseur(row);
//     // this.modal(FournisseurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   onPrinter() {
//     // if (this.type === 'TIERS') {
//     //   this.fournisseurService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // } else if (this.type === 'QUOTATION') {
//     //   this.demandeService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // } else if (this.type === 'BAILLEUR') {
//     //   this.bailleurService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // }
//   }
//   onExport() {
//     if (this.type === 'PROGRAMME') {
//     //   this.fournisseurService.getExport(this.userSession.uuid, this.filter);
//     // } else if (this.type === 'QUOTATION') {
//     //   this.demandeService.getExport(this.userSession.uuid, this.filter);
//     // } else if (this.type === 'BAILLEUR') {
//     //   this.bailleurService.getExport(this.userSession.uuid, this.filter);
//     // }
//   }
//   // onModel() {
//   //   if (this.type === 'TIERS') {
//   //     // this.programmeService.getGenerer();
//   //   } else if (this.type === 'QUOTATION') {
//   //     // this.pndService.getGenerer();
//   //   }
//   // }
//   // onImport() {
//   //   this.modalService.dismissAll();
//   //   const modalRef = this.modalService.open(ImportationComponent);
//   //   modalRef.componentInstance.type = this.type;
//   // }
//   // delete(row) {
//   //   Swal.fire({
//   //     title: '',
//   //     text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
//   //     showCancelButton: true,
//   //     showCloseButton: true,
//   //     cancelButtonText: 'Annuler',
//   //     confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
//   //     confirmButtonColor: '#d33',
//   //   }).then((willDelete) => {
//   //     if (willDelete.dismiss) {
//   //     } else {
//   //       this.fournisseurService.getDelete(row.uuid).subscribe((res: any) => {
//   //         if (res.status === 'success') {
//   //           const index = this.fournisseurs.findIndex((x) => {
//   //             return x.uuid === row.uuid;
//   //           });
//   //           if (index !== -1) {
//   //             this.fournisseurs.splice(index, 1);
//   //           }
//   //           Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
//   //         }
//   //       });
//   //     }
//   //   });
//   // }
//   // modal(component, type, size, center, backdrop, style?) {
//   //   this.modalService.open(component, {
//   //     ariaLabelledBy: type,
//   //     size: size,
//   //     centered: center,
//   //     backdrop: backdrop
//   //   }).result.then((result: any) => {
//   //     if(result == 'new') {
//   //       this.fournisseurService.getList(null, this.type, this.currentYear, null).subscribe(res => { return this.fournisseurs = res; }, error => {});
//   //     } else if(result === 'bailleur') {
//   //       this.bailleurService.getList().subscribe(res => { return this.bailleurs = res; }, error => {});
//   //     }
//   //   }, (reason) => {});
//   // }

  //   // getFilterData() {
  //   //   this.corpsMetierService.getList().subscribe(data => {
  //   //     let metiersList = data;
  //   //     for (const key in metiersList) {
  //   //       this.metiers.push({
  //   //         key: metiersList[key].id,
  //   //         value: metiersList[key].libelle
  //   //       });
  //   //     }
  //   //   });
  getFilterData() {
    this.corpsMetierService.index().subscribe(data => {
      let metiersList = data;
      for (const key in metiersList) {
        this.metiers.push({
          key: metiersList[key].id,
          value: metiersList[key].libelle
        });
      }
    });

  //   //   this.anneeService.getList().subscribe(data => {
  //   //     let anneeList = data;
  //   //     for (const key in anneeList) {
  //   //       this.anneeRow.push({
  //   //         key: anneeList[key].id,
  //   //         value: anneeList[key].libelle
  //   //       });
  //   //     }
  //   //   });
  //   // }
    this.anneeService.index().subscribe(data => {
      let anneeList = data;
      for (const key in anneeList) {
        this.anneeRow.push({
          key: anneeList[key].id,
          value: anneeList[key].libelle
        });
      }
    });
  }

  //   // tauxRemplissage(item) {
  //   //   let nullItems = 0;
  //   //   let notNullItem = 0;
  //   //   let totalItems = 0;

  //   //   let excludesKeys = [];

  //   //   if(item.type == 'ENTREPRISE'){
  //   //     excludesKeys = ['create', 'createdAt', 'update', 'updatedAt', 'file', 'folder', 'id', 'length', 'uuid', 'title', 'code', 'isBlackListed', 'isValid'];
  //   //   } else if (item.type == 'PARTICULIER') {
  //   //     excludesKeys = ['create', 'createdAt', 'update', 'updatedAt', 'file', 'folder', 'id', 'length', 'uuid', 'title', 'code', 'isBlackListed', 'isValid'];
  //   //   }

  //   //   if(item !== undefined){
  //   //     for (const key of Object.keys(item)) {
  //   //       if(!excludesKeys.includes(key)) totalItems++
  //   //       if((item[key] == null || item[key] == "" || item[key].length == 0) && !excludesKeys.includes(key)) nullItems++;
  //   //       if(item[key] !== null && item[key] !== "" && item[key].length !== 0 && !excludesKeys.includes(key)) notNullItem++;
  //   //     }
  //   //     return parseFloat((((notNullItem * 100) / totalItems).toFixed(2)));
  //   //   }

  //   //   return 0;
  //   // }
  // }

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

    onPrinter() {
      // this.fournisseurService.printer('LISTE', this.currentUser.uuid, this.onFilter);
        this.fournisseurService.printer('LISTE', this.currentUser.uuid, this.filter);
      // if (this.type === 'TIERS') {
      //   //     //   this.fournisseurService.getPrinter('LISTE', this.userSession.uuid, this.filter);
      //   this.fournisseurService.printer('LISTE', this.filterService.user.uuid, this.onFilter);
      // }
    }

    onExport() {
      this.fournisseurService.export(this.filterService.user.uuid, this.onFilter);
    }

  add() {
    // this.openModal(FournisseurAddComponent, 'xl', true, 'static', false, false, '',  {
    //     edit: false,
    // });
    // this.router.navigate(['/admin/fournisseur/add', 'new']);
    this.router.navigateByUrl(`/admin/fournisseur/add/new`);
    // this.router.navigateByUrl(`/admin/rh/agents/add/new`)
  }

    onDelete() {}

    onResetFilterForm() {}

    showFournisseur(fournisseur:Fournisseur) {
      this.fournisseurService.setFournisseur(fournisseur);
    if (fournisseur.tiersType === 'FONCTIONNEMENT') {
      this.router.navigate(['/admin/fournisseur/show/FONCTIONNEMENT/' + fournisseur.uuid]);
    } else {
      this.router.navigate(['/admin/fournisseur/show/MOD/' + fournisseur.uuid]);
    }
    }

    // editFournisseur(fournisseur) {}

    editFournisseur(fournisseur: Fournisseur) {
      this.router.navigateByUrl(`/admin/fournisseur/add/${fournisseur.uuid}`);
    }

  delete(fournisseur) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class='ri-delete-bin-6-line align-bottom'></i> Oui`,
      cancelButtonText: `<i class='ri-close-line align-bottom'></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.fournisseurService.delete(fournisseur.uuid).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              // Retirer le fournisseur du tableau local
              const index = this.fournisseurs.findIndex(x => x.uuid === fournisseur.uuid);
              if (index !== -1) {
                this.fournisseurs.splice(index, 1);
              }
              Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
            }
          },
          error: (error) => {
            Swal.fire('Opération échouée', 'Erreur lors de la suppression !', 'error');
            console.error("Erreur => ", error)
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
  }

    handleSelectionChange(event: any) {
  
      this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
      this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
      if (this.selectedRowsData.length > 0) {
        this.isdeleteView = true;
      }else {
        this.isdeleteView = false;
      }
    }
    get f() { return this.filterForm.controls; }
}
