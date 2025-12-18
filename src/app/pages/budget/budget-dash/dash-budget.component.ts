import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { BudgetService } from '@core/services/budget/budget.service';
import { FilterService } from '@core/services/other/filter.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';

// Interfaces pour le typage
interface BudgetWidget {
  dotationProduit: number;
  dotationCharge: number;
  dotationImmo: number;
  budget: { nombre: number; montant: number };
  ligne: { nombre: number; montant: number };
  depassement: { nombre: number; montant: number; taux: number };
  tauxConso: number;
}

interface BudgetItem {
  //
 
  
  //
  uuid: string;
  type: string;
  libelle: string;
  detail?: string;
  dateV?: Date;
  dateValidation?: Date;
  montantV?: number;
  dotationBudgetaire: number;
  engagementCumule: number;
  disponibleBudget: number;
  tauxConsommation?: number;
  montantConsommation?: number;
  tauxDepassement?: number;
  montantDepassement?: number;
  statut: string;
}

interface LigneDepassement {
  uuid: string;
  numero: string;
  libelle: string;
  budget: { libelle: string };
  dotationBudgetaire: number;
  engagementCumule: number;
  disponibleBudget: number;
  tauxConsommation: number;
  montantConsommation: number;
  tauxDepassement: number;
  montantDepassement: number;
}

interface DashboardData {
  widget: BudgetWidget;
  listing: {
    budgets: {
      budgets: BudgetItem[];
      charges: BudgetItem[];
      produits: BudgetItem[];
    };
    depassements: LigneDepassement[];
  };
}

interface BudgetTotals {
  dotation: number;
  engagement: number;
  disponible: number;
  consommation: number;
  depassement: number;
}

@Component({
  selector: 'app-budget-dash',
  templateUrl: './budget-dash.component.html',
  styleUrls: ['./budget-dash.component.scss']
})
export class BudgetDashComponent implements OnInit {
  //
  filter: any;
  datas: any;
  widget: any;
  sommeDotation: number = 0;
  sommeEngagement: number = 0;
  sommeDisponible: number = 0;
  sommeDepassement: number = 0;
  sommeConsommation: number = 0;

  sommeDotationP: number = 0;
  sommeEngagementP: number = 0;
  sommeDisponibleP: number = 0;
  sommeDepassementP: number = 0;
  sommeConsommationP: number = 0;

  sommeDotationC: number = 0;
  sommeEngagementC: number = 0;
  sommeDisponibleC: number = 0;
  sommeDepassementC: number = 0;
  sommeConsommationC: number = 0;
  
  sommeDepDotation: number = 0;
  sommeDepEngagement: number = 0;
  sommeDepDisponible: number = 0;
  sommeDepDepassement: number = 0;
  sommeDepConsommation: number = 0;

  budgetsCharges: any[] = [];
  budgetsProduits: any[] = [];
  //
  
  // États principaux
  isLoading = false;
  dashboardData: DashboardData | null = null;
  filterForm: FormGroup;  
  budgetSelected: any = null;
  type: string = "TOUT";
  // Configuration DataTable
  dtOptions: any = {};
  counts = GlobalComponent.counts;
  
  // Données pour les filtres
  budgetOptions: Array<{key: number; value: string}> = [];
  anneeOptions: Array<{key: number; value: string}> = [];
  listingBudgets: []
  listingDepassements : []
 filterCollapsed: boolean = false;
  // Totaux calculés
  totals = {
    general: this.createEmptyTotals(),
    produits: this.createEmptyTotals(),
    charges: this.createEmptyTotals(),
    depassements: this.createEmptyTotals()
  };
  
  // Configuration des onglets
  readonly tabTypes = ['TOUT', 'PRODUITS', 'CHARGES'] as const;
  activeTab: typeof this.tabTypes[number] = 'TOUT';
    // Options de sélection
  readonly etatsRow = [
    { label: 'Banque', value: 'BANQUE' },
    { label: 'Caisse', value: 'CAISSE' }
  ];

  // Configuration du filtre
  private defaultFilter = {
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
    type: "TOUT",
    uuid: null,
    exercice: null
  };
  
  currentFilter = { ...this.defaultFilter };
  
  
  // Options pour les sélecteurs
  private readonly countOptions = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" },
    { key: "200", value: "200" }
  ];
  
  typeRowOptions = [
    { label: "TOUT", value: "TOUT" }
  ];

  constructor(
    private router: Router,
    private formBuilder : FormBuilder,  
    private anneeService: AnneeService,
    private budgetService: BudgetService,
    private filterService: FilterService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initializePermissions();
    this.initializeDataTable();
  }

  // async ngOnInit(): Promise<void> {
  //   try {
  //     await this.loadInitialData();
  //     this.buildSearchInputs();
  //     await this.loadDashboardData();
  //   } catch (error) {
  //     console.error('Erreur lors de l\'initialisation:', error);
  //   }
  // }

  ngOnInit() {
    this.onFilter(this.defaultFilter)
    this.dtOptions = Globals.dataTable;
  }

  // === INITIALISATION ===
  
  private initializePermissions(): void {
    const permissions = JSON.parse(localStorage.getItem('permission-agr') || '[]');
    this.permissionsService.loadPermissions(permissions);
  }
  
  private initializeDataTable(): void {
    this.dtOptions = Globals.dataTable;
  }
  
  private async loadInitialData(): Promise<void> { 
    await Promise.all([
      this.loadBudgetOptions(),
      this.loadAnneeOptions()
    ]);
  }
  
  onResetFilterForm() {
      this.filterForm.reset();
      this.filterForm.get('count')?.setValue(25);      
  }

  private async loadBudgetOptions(): Promise<void> {
    try {
      const budgets = await this.budgetService.index().toPromise();
      this.budgetOptions = budgets
        .filter(budget => ['ACTIF', 'TERMINE', 'VALIDE'].includes(budget.statut))
        .map(budget => ({
          key: budget.id,
          value: `${budget.title} ${budget.detail || ''}`.trim()
        }));
    } catch (error) {
      console.error('Erreur lors du chargement des budgets:', error);
    }
  }
  
  private async loadAnneeOptions(): Promise<void> {
    try {
      const annees = await this.anneeService.index().toPromise();
      this.anneeOptions = annees.map(annee => ({
        key: annee.id,
        value: annee.libelle
      }));
      
      // Définir l'année par défaut
      const defaultYear = this.findCurrentYear(annees);
      if (defaultYear) {
        this.currentFilter.exercice = defaultYear.id;
      }
    } catch (error) {
      console.error('Erreur lors du chargement des années:', error);
    }
  }
  
  private findCurrentYear(annees: any[]): any {
    const currentDate = new Date();
    return annees.find(annee => {
      const anneeDate = new Date(annee.date);
      const nextYear = new Date(anneeDate);
      nextYear.setFullYear(anneeDate.getFullYear() + 1);
      return currentDate >= anneeDate && currentDate < nextYear;
    }) || annees[0];
  }

   // Gestionnaires d'événements
  onBudgetChange(budgetUuid: string): void {
   
    this.budgetService.show(budgetUuid).subscribe({
      next: (response) => {
        if (response?.data) {
          this.budgetSelected = response.data;
          this.filterForm.patchValue({ budget: budgetUuid });
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement du budget:', error);        
      }
    });
  }
  
  private buildSearchInputs(): void {
    // Mettre à jour l'année par défaut dans les inputs
    const defaultYear = this.anneeOptions.find(option => 
      option.key === this.currentFilter.exercice
    );
    
    this.filterForm = this.formBuilder.group({
        budget: [null],
        dateF: [null],
        dateD: [null],
        count: [10]
      });
  }

  // === CHARGEMENT DES DONNÉES ===
  
  private async loadDashboardData(): Promise<void> {
    try {
      this.isLoading = true;
      
      const response = await this.filterService.dashboard(
        this.currentFilter, 
        'budget', 
        null
      ).toPromise();
      
      this.dashboardData = response;
      this.calculateTotals();
      
    } catch (error) {
      console.error('Erreur lors du chargement du dashboard:', error);
    } finally {
      this.isLoading = false;
    }
  }

  // === CALCULS DES TOTAUX ===
  
  private calculateTotals(): void {
    if (!this.dashboardData) return;
    
    const { listing } = this.dashboardData;
    
    // Réinitialiser tous les totaux
    this.resetAllTotals();
    
    // Calculer les totaux pour chaque section
    this.totals.general = this.calculateSectionTotals(listing.budgets.budgets);
    this.totals.produits = this.calculateSectionTotals(listing.budgets.produits);
    this.totals.charges = this.calculateSectionTotals(listing.budgets.charges);
    this.totals.depassements = this.calculateDepassementTotals(listing.depassements);
  }
  
  private calculateSectionTotals(items: BudgetItem[]): BudgetTotals {
    return items?.reduce((totals, item) => ({
      dotation: totals.dotation + (item.dotationBudgetaire || 0),
      engagement: totals.engagement + (item.engagementCumule || 0),
      disponible: totals.disponible + (item.disponibleBudget || 0),
      consommation: totals.consommation + (item.montantConsommation || 0),
      depassement: totals.depassement + (item.montantDepassement || 0)
    }), this.createEmptyTotals()) || this.createEmptyTotals();
  }
  
  private calculateDepassementTotals(items: LigneDepassement[]): BudgetTotals {
    return items?.reduce((totals, item) => ({
      dotation: totals.dotation + (item.dotationBudgetaire || 0),
      engagement: totals.engagement + (item.engagementCumule || 0),
      disponible: totals.disponible + (item.disponibleBudget || 0),
      consommation: totals.consommation + (item.montantConsommation || 0),
      depassement: totals.depassement + (item.montantDepassement || 0)
    }), this.createEmptyTotals()) || this.createEmptyTotals();
  }
  
  private createEmptyTotals(): BudgetTotals {
    return {
      dotation: 0,
      engagement: 0,
      disponible: 0,
      consommation: 0,
      depassement: 0
    };
  }
  
  private resetAllTotals(): void {
    this.totals = {
      general: this.createEmptyTotals(),
      produits: this.createEmptyTotals(),
      charges: this.createEmptyTotals(),
      depassements: this.createEmptyTotals()
    };
  }

  // === GESTIONNAIRES D'ÉVÉNEMENTS ===
  
  // onFilter(filterEvent: any): void {
  //   // S'assurer que l'exercice est toujours inclus
  //   this.currentFilter = {
  //     ...filterEvent,
  //     exercice: filterEvent.exercice || this.currentFilter.exercice
  //   };
    
  //   this.loadDashboardData();
  // }

  onFilter($event) {
    // S'assurer que l'exercice est toujours inclus dans la requête
    const filterEvent = {
     ...$event,
     exercice: $event.exercice || this.defaultFilter.exercice
   };

   this.type = $event.type
   this.filterService.dashboard($event, 'budget', null).subscribe(
     res => {
       this.filter = this.filterService.filter;
       this.datas = res;
       this.onCalcul(this.datas);
       this.widget = this.datas.widget;
       this.listingBudgets = []

       this.datas.listing.budgets.budgets.forEach(element => {
         if(element.statut === "ACTIF" || element.statut === 'TERMINE' ||element.statut === 'VALIDE'){
           this.listingBudgets = this.datas.listing.budgets.budgets;
         }          
       });

         this.budgetsCharges = this.datas.listing.budgets.charges;
         this.budgetsProduits = this.datas.listing.budgets.produits;
         this.listingDepassements = this.datas.listing.depassements;

       if (this.type === "TOUT") {}
       return this.datas;
     },
     err => { }
   );
 }

 onCalcul(data) {
  this.sommeDotation = 0
  this.sommeEngagement = 0
  this.sommeDisponible = 0
  this.sommeDepassement = 0
  this.sommeConsommation = 0

  if(data.listing.budgets.budgets) {
    data.listing.budgets.budgets.forEach(item => {
      this.sommeDotation += item.dotationBudgetaite;
      this.sommeEngagement += item.engagementCumule;
      this.sommeDisponible += item.disponibleBudget;
      this.sommeDepassement += item.montantDepassement;
      this.sommeConsommation += item.montantConsommation;
    })
  }

  if(data.listing.budgets.charges) {
    data.listing.budgets.charges.forEach(item => {
      this.sommeDotationP += item.dotationBudgetaite;
      this.sommeEngagementP += item.engagementCumule;
      this.sommeDisponibleP += item.disponibleBudget;
      this.sommeDepassementP += item.montantDepassement;
      this.sommeConsommationP += item.montantConsommation;
    })
  }

  if(data.listing.budgets.produits) {
    data.listing.budgets.produits.forEach(item => {
      this.sommeDotationC += item.dotationBudgetaite;
      this.sommeEngagementC += item.engagementCumule;
      this.sommeDisponibleC += item.disponibleBudget;
      this.sommeDepassementC += item.montantDepassement;
      this.sommeConsommationC += item.montantConsommation;
    })
  }

  if(data.listing.depassements) {
    data.listing.depassements.forEach(item => {
      this.sommeDepDotation += item.dotationBudgetaite;
      this.sommeDepEngagement += item.engagementCumule;
      this.sommeDepDisponible += item.disponibleBudget;
      this.sommeDepDepassement += item.montantDepassement;
      this.sommeDepConsommation += item.montantConsommation;
    })
  }
}
  
  onChangeTab(tabType: typeof this.tabTypes[number]): void {
    this.activeTab = tabType;
    this.currentFilter.type = tabType;
    this.loadDashboardData();
  }

  // === ACTIONS ===
  
  showDetails(type: 'BUDGET' | 'LIGNE' | 'exercice', item: any): void {
    switch (type) {
      case 'BUDGET':
        this.budgetService.setBudget(item);
        this.router.navigate(['/outils/budget/' + item.uuid + '/show']);
        break;
      case 'exercice':
        this.budgetService.setBudget(item);
        this.router.navigate(["/outils/budget/" + item.uuid + "/" + type]);
        break;
      case 'LIGNE':
        this.router.navigate(['/admin/budget/ligne/show/' + item.uuid]);
        break;
    }
  }
  
  printItem(type: 'BUDGET' | 'LIGNE', item: any): void {
    // À implémenter selon vos besoins d'impression
    console.log('Impression:', type, item);
  }

  // === GETTERS POUR LE TEMPLATE ===
  
  // get widget(): BudgetWidget | null {
  //   return this.dashboardData?.widget || null;
  // }
  
  get budgetsList(): BudgetItem[] {
    return this.dashboardData?.listing.budgets.budgets?.filter(
      budget => ['ACTIF', 'TERMINE', 'VALIDE'].includes(budget.statut)
    ) || [];
  }
  
  // get budgetsCharges(): BudgetItem[] {
  //   return this.dashboardData?.listing.budgets.charges || [];
  // }
  
  // get budgetsProduits(): BudgetItem[] {
  //   return this.dashboardData?.listing.budgets.produits || [];
  // }
  
  get lignesDepassement(): LigneDepassement[] {
    return this.dashboardData?.listing.depassements || [];
  }
  
  get hasData(): boolean {
    return !!this.dashboardData && (
      this.budgetsList.length > 0 ||
      this.budgetsCharges.length > 0 ||
      this.budgetsProduits.length > 0 ||
      this.lignesDepassement.length > 0
    );
  }

  // === MÉTHODES UTILITAIRES ===
  
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('fr-FR').format(value || 0);
  }
  
  formatPercentage(value: number): string {
    return `${value || 0}%`;
  }
  
  getBadgeClass(type: string): string {
    const badgeMap: Record<string, string> = {
      'PRODUIT': 'badge-success',
      'CHARGE': 'badge-warning',
      'IMMOBILISATION': 'badge-info'
    };
    return badgeMap[type] || 'badge-secondary';
  }

  onChangeLoad(bool: boolean, type: string): void {
  //   this.view = bool;
  //   // this.type = type;
  //   // this.fournisseurService.uuid = this.f.uuid;
  //   if(type === 'TABLEAU'){
  //     this.onGetDashboard(this.f.uuid);
  //   }else if(type === 'INFORMATIONS'){
  //     console.log(type)
  //   }else if(type === 'APPEL'){
  //     console.log(type)
  //   }else if(type === 'DEMANDE'){
  //     console.log(type)
  //     this.demandeService.tiersUuid = this.f.uuid;
  //     console.log('this.fournisseur.uuid', this.f.uuid)
  //   }else if(type === 'DEVIS'){
  //     console.log(type)
  //     //this.fournisseurService.uuid = this.f.uuid;
  //     console.log('this.fournisseur.uuid', this.f.uuid)
  //   }else if(type === 'COMMANDE'){
  //     console.log(type)
  //     this.commandeService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
  //       this.commandes = res;
  //     })
  //   }else if(type === 'ORDRE'){
  //     this.ordreService.index(null, this.route.snapshot.params['id']).subscribe((res: any) => {
  //       this.os = res;
  //     })
  //   }else if(type === 'RECEPTION'){
  //     this.receptionService.index(this.route.snapshot.params['id'], null).subscribe((res: any) => {
  //       this.receptions = res;
  //     })
  //   }else if(type === 'CERTIFICAT'){
  //     this.certificatService.index(this.route.snapshot.params['id'], null).subscribe((res: any) => {
  //       this.certificats = res;
  //     })
  //   }else if(type === 'FACTURE'){
  //     this.factureService.index(this.route.snapshot.params['id'], null, null).subscribe((res: any) => {
  //       this.factures = res;
  //     })
  //   }else if(type === 'PAIEMENT'){
  //     this.paiementTiersService.index(this.route.snapshot.params['id'], null).subscribe((res: any) => {
  //       this.paiements = res;
  //     })
  //   }else if(type === 'PROJET'){
  //     console.log(type)
  //     this.projetService.index(null, null, null, this.route.snapshot.params['id']).subscribe(res =>{
  //       this.projets = res
  //     })
  //   }else if(type === 'CONTRAT'){
  //     this.contratMarcheService.index(null, null, null, this.route.snapshot.params['id']).subscribe(res =>{
  //       this.contratsMarche = res
  //     })
  //   }else if(type === 'FICHIER'){
  //     console.log(type)
  //   }else if(type === 'COURRIER'){
  //     console.log(type)
  //   }else if(type === 'BORDEREAU'){
  //     this.fournisseurService.uuid = this.f.uuid;
  //     /* this.bordereauService.getList(null).subscribe((res: any) => {
  //       this.bordereau = res;
  //     }) */
  //     console.log(type)
  //   }else if(type === 'ANALYSE'){
  //     console.log(type)
  //   }else if(type === 'EVALUATION'){
  //     console.log(type)
  //   }
   if (type =='TOUT') {
      // this.loadBudgetOptions();
      this.ngOnInit()
   }
   console.log("budget:",this.loadBudgetOptions())
  }

}