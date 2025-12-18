import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Projet } from '@core/models/projet/projet';
import { Bailleur } from '@core/models/tiers/bailleur';
// import { Globals } from '@core/theme/shared/utils/globals';
import { FilterService } from '@core/services/other/filter.service';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { DemandeService } from '@core/services/rh/demande.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { BailleurService } from '@core/services/tiers/bailleur.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
// import { FormField } from '@core/theme/shared/components/search/search.component';
import { PaiementMissionShowComponent } from '../paiement-mission/paiement-mission-show/paiement-mission-show.component';
import { Router } from '@angular/router';
import { FactureService } from '@core/services/tiers/facture.service';
import { FacturationModService } from '@core/services/sap-mod/facturation-mod.service';
import { FactureShowComponent } from '@pages/fournisseur/facture/facture-show/facture-show.component';
import { FormField } from '@shared/components/search/search.component';

@Component({
  selector: 'app-facture-paiement',
  templateUrl: './facture-paiement.component.html',
  styleUrls: ['./facture-paiement.component.scss']
})
export class FacturePaiementComponent implements OnInit {
  datas: any;
  filter: any;
  widget: any;
  dtOptions: any = {};
  isTableView: boolean = false;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  filterCollapsed: boolean = false;
  currentYear: number;
  titleIcon = 'pe-7s-file';
  type: string = "FACTURE_FOURNISSEUR";
  titleHeading = 'Facture fournisseur';
  titleDescription = 'Liste des factures fournisseur';
  annees: any[] = [];
  anneeRow: any[] = [];
  factures: any[] = [];
  rapports: any[] = [];
  listeTresoreries = [];
  paiements: any[] = [];
  fournisseurs: any = [];
  projets: Projet[] = [];
  listProjets: any[] = [];
  listBailleurs: any[] = [];
  bailleurs: Bailleur[] = [];
  listFournisseurs: any[] = [];
  tresoreries: Tresorerie[] = [];
  inputs: FormField<string>[] = [];
  categoriesFour= [
    { key: "FONTIONNEMENT", value: "FONTIONNEMENT" },
    { key: "MOD"          , value: "MOD" }
  ];
  typeRow = [
    { label: "Facture fournisseur"    , value: "FACTURE_FOURNISSEUR" },
    { label: "Facture MOD"            , value: "FACTURE_MOD" },
    { label: "Paiements fournisseur"  , value: "PAIEMENT_FOURNISSEUR" },
    { label: "Paiements MOD"          , value: "PAIEMENT_MOD" },
    { label: "Paiements indemnisation", value: "PAIEMENT_INDEMNISATION" },
    { label: "Paiements mission"      , value: "PAIEMENT_MISSION" },
    { label: "Rapport"                , value: "RAPPORT" }
  ];
  typeTresorerie = [
    { key: "CAISSE", value: "CAISSE" },
    { key: "BANQUE", value: "BANQUE" },
  ];
  numbers = [
    { key: "30", value: "30 Jours" },
    { key: "60", value: "60 Jours" },
    { key: "120", value: "120 Jours" },
  ];
  countRow = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" },
    { key: "200", value: "200" }
  ];
  /**
   * BreadCrumbItems
   * @param type 
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'FINANCE', active: true },
      { label: 'Facture-paiement', active: true },
      { label: 'factures', active: true }
    ];
  }
  event = {
    categorie: null,
    code: null,
    count: 25,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    label: null,
    libelle: null,
    autre: null,
    ordre: "ASC",
    type: "FACTURE_FOURNISSEUR",
    uuid: null
  }
  totalP: number = 0;
  totalR: number = 0;
  totalPa: number = 0;
  totalPi: number = 0;
  totalFactureMod: number = 0;
  totalFactureTiers: number = 0;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private projetService: ProjetService,
    private filterService: FilterService,
    private demandeService: DemandeService,
    private factureService: FactureService,
    private bailleurService: BailleurService,
    private tresorerieService: TresorerieService,
    private fournisseurService: FournisseurService,
    private facturationService: FacturationModService,
    ) {
    this.getYear();
    this.inputs = this.getInputs();
    this.tresorerieService.index().subscribe(res => { 
      this.tresoreries = res; 
      for (const key in this.tresoreries) {
        this.listeTresoreries.push({
          key: this.tresoreries[key].id,
          value: this.tresoreries[key].libelle
        });
      }
    }, error => { });

    this.fournisseurService.index().subscribe(res => { 
      this.fournisseurs = res; 
      for (const key in this.fournisseurs) {
        this.listFournisseurs.push({
          key: this.fournisseurs[key].id,
          value: this.fournisseurs[key].nom
        });
      }
    }, error => { });

    this.bailleurService.index().subscribe(res => { 
      this.bailleurs = res; 
      for (const key in this.bailleurs) {
        this.listBailleurs.push({
          key: this.bailleurs[key].id,
          value: this.bailleurs[key].nom
        });
      }
    }, error => { });

    // this.projetService.index(null).subscribe(res => { 
    //   this.projets = res; 
    //   for (const key in this.projets) {
    //     this.listProjets.push({
    //       key: this.projets[key].id,
    //       value: this.projets[key].libelle
    //     });
    //   }
    // }, error => { });
  }

  ngOnInit() {
    this.onFilter(this.event)
    this.getBreadCrumbItems();
    // this.dtOptions = Globals.dataTable;
  }

  onFilter($event) {
    this.filter = null;
    this.filterService.type = this.type;
    this.factures = [];
    this.rapports = [];
    this.paiements = [];
    this.filterService.search($event, "facture_paiement", null).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.datas = res;
        // console.log(this.datas)
        // if (this.type === "FACTURE_FOURNISSEUR") {
        //   this.factures = this.datas.listing;
        //   this.factures.forEach(item => { this.totalFactureTiers += item.total })
        //   return this.factures;
        // } else if (this.type === "FACTURE_MOD") {
        //   this.factures = this.datas.listing;
        //   this.factures.forEach(item => { this.totalFactureMod += item.montantTtc })
        //   return this.factures;
        // } else if (this.type === "PAIEMENT_FOURNISSEUR") {
        //   this.paiements = this.datas.listing;
        //   return this.paiements;
        // } else if (this.type === "PAIEMENT_MOD") {
        //   this.paiements = this.datas.listing;
        //   return this.paiements;
        // } else if (this.type === "PAIEMENT_INDEMNISATION") {
        //   this.paiements = this.datas.listing;
        //   return this.paiements;
        // } else if (this.type === "PAIEMENT_MISSION") {
        this.widget = this.datas.widget;
        // Réinitialiser les totaux à chaque filtre
        this.totalFactureTiers = 0;
        this.totalFactureMod = 0;

        switch (this.type) {
          case "FACTURE_FOURNISSEUR":
            this.factures = Array.isArray(this.datas.listing) ? this.datas.listing : [];
            this.factures.forEach(item => { 
              if (item && item.total) {
                this.totalFactureTiers += Number(item.total) || 0;
              }
            });
            break;
          case "FACTURE_MOD":
            this.factures = Array.isArray(this.datas.listing) ? this.datas.listing : [];
            this.factures.forEach(item => { 
              if (item && item.montantTtc) {
                this.totalFactureMod += Number(item.montantTtc) || 0;
              }
            });
            break;
          case "PAIEMENT_FOURNISSEUR":
          case "PAIEMENT_MOD":
          case "PAIEMENT_INDEMNISATION":
          case "PAIEMENT_MISSION":
            this.paiements = Array.isArray(this.datas.listing) ? this.datas.listing : [];
            break;
          case "RAPPORT":
            this.rapports = Array.isArray(this.datas.listing) ? this.datas.listing : [];
            break;
        }
      },
      err => { }
    );
  }

  onChangeLoad(view:boolean, $event) {
    this.type = $event;
    this.event.type = this.type;
    if ($event === "FACTURE_FOURNISSEUR") {
      this.titleIcon = 'pe-7s-file';
      this.titleHeading = 'Facture fournisseur';
      this.titleDescription = 'Liste des factures fournisseur';
      this.onFilter(this.event);
    } else if ($event === "FACTURE_MOD") {
      this.titleIcon = 'pe-7s-file';
      this.titleHeading = 'Facture MOD';
      this.titleDescription = 'Liste des factures MOD';
      this.onFilter(this.event);
    } else if ($event === "PAIEMENT_FOURNISSEUR") {
      this.titleIcon = 'pe-7s-cash';
      this.titleHeading = 'Paiement fournisseur';
      this.titleDescription = 'Liste des paiements fournisseur';
      this.onFilter(this.event);
    } else if ($event === "PAIEMENT_MOD") {
      this.titleIcon = 'pe-7s-cash';
      this.titleHeading = 'Paiement MOD';
      this.titleDescription = 'Liste des paiements MOD';
      this.onFilter(this.event);
    } else if ($event === "PAIEMENT_INDEMNISATION") {
      this.titleIcon = 'pe-7s-cash';
      this.titleHeading = 'Paiement indemnisation';
      this.titleDescription = 'Liste des paiements indemnisation';
      this.onFilter(this.event);
    } else if ($event === "PAIEMENT_MISSION") {
      this.titleIcon = 'pe-7s-cash';
      this.titleHeading = 'Paiement mission';
      this.titleDescription = 'Liste des paiements mission';
      // this.demandeService.getList(null, 'MISSION', 'VALIDE').subscribe(res => { return this.paiements = res; }, error => { });
    } else if ($event === "RAPPORT") {
      this.titleIcon = 'pe-7s-file';
      this.titleHeading = 'Rapport';
      this.titleDescription = 'Liste des rapports';
    }
  }
  

  /**
   * Detail
   * @param type 
   * @param data 
   */
  showData(type, data) {
    if (type === 'TIERS') {
      this.fournisseurService.setFournisseur(data);
      if (data.tiersType === 'FONCTIONNEMENT') {
        this.router.navigate(['/admin/fournisseur/show/FONCTIONNEMENT/' + data.uuid]);
      } else {
        this.router.navigate(['/admin/fournisseur/show/MOD/' + data.uuid]);
      }
    } else if(type === 'FACTURE_FOURNISSEUR') {
      this.factureService.setFacture(data)
      this.modal(FactureShowComponent, 'modal-basic-title', 'lg', true, 'static')
    } else if(type === 'FACTURE_MOD') {
      this.facturationService.setFacturation(data);
      this.router.navigate(['/admin/sap-mod/facturation/show/' + data.uuid + '/SHOW']);
    }
  }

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

  getInputs() {
    return [
      new FormField<string>({
        controlType: "dropdown",
        key: "categorie_fournisseur",
        label: "Catégorie de fournisseur",
        top: true,
        multiple: false,
        options: this.categoriesFour,
        groups: ["FACTURE_FOURNISSEUR", 'PAIEMENT_FOURNISSEUR'],
        value:null,
        column: 3
      }),
      new FormField<string>({
        controlType: "dropdown",
        key: "fournisseur",
        label: "Fournisseur",
        top: true,
        multiple: false,
        options: this.listFournisseurs,
        groups: ["FACTURE_FOURNISSEUR", 'PAIEMENT_FOURNISSEUR'],
        value:null,
        column: 3
      }),
      new FormField<string>({
        controlType: "dropdown",
        key: "exercice",
        label: "Année d'exercice",
        top: true,
        multiple: false,
        options: this.annees,
        groups: ["ALL"],
        value:`${this.currentYear}`,
        column: 3
      }),
  
      new FormField<string>({
        controlType: "textbox",
        key: 'montant_depart',
        type: 'number',
        label: 'Montant compris entre (Montant départ)',
        groups: ['FACTURE_FOURNISSEUR', 'FACTURE_MOD'],
        top: true,
        column: 3
      }),
      new FormField<string>({
        controlType: "textbox",
        key: 'montant_fin',
        type: 'number',
        label: 'Montant compris entre (Montant fin)',
        groups: ['FACTURE_FOURNISSEUR', 'FACTURE_MOD'],
        top: true,
        column: 3
      }),
      new FormField<string>({
        controlType: "textbox",
        key: 'facture_echues',
        type: 'number',
        label: 'Factures échues dans: (mois. Ex: 2)', // Factures échues dans 2 mois
        groups: ['FACTURE_FOURNISSEUR', 'FACTURE_MOD'],
        top: true,
        column: 3
      }),
      new FormField<string>({
        controlType: "dropdown",
        key: "facture_superieur",
        label: 'Factures de date récep. supérieur à',
        top: true,
        multiple: false,
        options: this.numbers,
        groups: ['FACTURE_FOURNISSEUR', 'FACTURE_MOD'],
        value:null,
        column: 3
      }),
      new FormField<string>({
        controlType: "dropdown",
        key: 'facture_inferieur',
        label: 'Factures de date récep. inférieur à:',
        top: true,
        multiple: false,
        options: this.numbers,
        groups: ['FACTURE_FOURNISSEUR', 'FACTURE_MOD'],
        value:null,
        column: 3
      }),
  
      new FormField<string>({
        controlType: "dropdown",
        key: "bailleur",
        label: "Bailleur",
        top: true,
        multiple: false,
        options: this.listBailleurs,
        groups: ["FACTURE_MOD", 'PAIEMENT_MOD'],
        value:null,
        column: 3
      }),
  
  
      new FormField<string>({
        controlType: "dropdown",
        key: "tresorerie",
        label: "Libellé de la trésorerie",
        top: true,
        multiple: false,
        options: this.listeTresoreries,
        groups: ["PAIEMENT_FOURNISSEUR", "PAIEMENT_MOD", "PAIEMENT_INDEMNISATION", "PAIEMENT_MISSION"],
        value:null,
        column: 3
      }),
      new FormField<string>({
        controlType: "dropdown",
        key: "type_tresorerie",
        label: "Type de trésorerie",
        top: true,
        multiple: false,
        options: this.typeTresorerie,
        groups: ["PAIEMENT_FOURNISSEUR", "PAIEMENT_MOD", "PAIEMENT_INDEMNISATION", "PAIEMENT_MISSION"],
        value:null,
        column: 3
      }),
      new FormField<string>({
        controlType: "dropdown",
        key: "projet",
        label: "Projet",
        top: true,
        multiple: false,
        options: this.listProjets,
        groups: ["PAIEMENT_INDEMNISATION"],
        value:null,
        column: 3
      }),
  
      new FormField<string>({
        controlType: "textbox",
        key: 'dateCreation',
        type: 'date',
        label: 'Date de création',
        groups: ['ALL'],
        top: false,
        column: 3
      }),
      new FormField<string>({
        controlType: "textbox",
        key: 'dateD',
        type: 'date',
        label: 'Date de début',
        groups: ['ALL'],
        top: false,
        column: 3
      }),
      new FormField<string>({
        controlType: "textbox",
        key: 'dateF',
        type: 'date',
        label: 'Date de fin',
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
        value: '25',
        top: false,
        column: 3
      }),
    ]
  }
  
  onShow(type, data) {
    if(type === "MISSION") {
      this.demandeService.setDemande(data)
      this.modal(PaiementMissionShowComponent, 'modal-basic-title', 'xl', true, 'static');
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

  onPrint(type, data) {
    if(type === "MISSION") {
      
    }
  }
  
  onExport() {}
  
  onImport() {}
  
  onGenerate() {}

  onPrinter() {}

  show(any){}

  print(any){}

}
