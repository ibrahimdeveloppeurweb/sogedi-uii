import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DxDataGridComponent } from 'devextreme-angular';
import { NgxPermissionsService } from 'ngx-permissions';

import { BudgetService } from '@core/services/budget/budget.service';
import { FilterService } from '@core/services/other/filter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GlobalComponent } from 'src/app/global-component';

interface LigneBudgetaire {
  uuid: string;
  compte: string;
  libelle: string;
  categorie: string;
  type: string;
  annee: string;
  dotationBudgetaire: number;
  engagementCumule: number;
  disponibleBudget: number;
  tauxConsommation: number;
  montantConsommation: number;
  tauxDepassement: number;
  montantDepassement: number;
}

interface FilterData {
  budget?: string;
  ligne?: string;
  type: string;
  ordre: string;
  count: number;
}

interface BudgetTotals {
  dotation: number;
  engagement: number;
  disponible: number;
  consommation: number;
  depassement: number;
}

@Component({
  selector: 'app-ligne-budgetaire-list',
  templateUrl: './ligne-budgetaire-list.component.html',
  styleUrls: ['./ligne-budgetaire-list.component.scss']
})
export class LigneBudgetaireListComponent implements OnInit {
  @ViewChild('dataGrid', { static: false }) dataGrid: DxDataGridComponent;

  // Configuration
  readonly TYPE_OPTIONS = [
    { label: "LIGNE BUDGET", value: "LIGNE_BUDGET" }
  ];

  theming = GlobalComponent.theming;

  readonly COUNT_OPTIONS = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" },
    { key: "200", value: "200" }
  ];

  readonly DEFAULT_FILTER: FilterData = {
    type: "TOUT",
    ordre: "ASC",
    count: 25
  };

  // État du composant
  filterForm: FormGroup;
  isLoading = false;
  filterCollapsed = false;
  type = "TOUT";

  // Données
  datas: LigneBudgetaire[] = [];
  lignes: LigneBudgetaire[] = [];
  rowLignes: LigneBudgetaire[] = [];
  budgets: any[] = [];
  listBudget: any[] = [];

  // Sélections actuelles
  budgetSelected: any = null;
  ligneSelected: any = null;

  // Totaux calculés
  totals: BudgetTotals = this.initializeTotals();

  // Utilisateur et permissions
  user: any;
  agentId: any;
  counts = GlobalComponent.counts;

  constructor(
    private router: Router,
    private filterService: FilterService,
    private budgetService: BudgetService,
    private formBuilder: FormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initializeComponent();
  }

  ngOnInit(): void {
    this.loadData();
  }

  // === INITIALISATION ===
  private initializeComponent(): void {
    this.initFilterForm();
    this.loadUser();
    this.setupPermissions();
    this.loadBudgets();
  }

  private initFilterForm(): void {
    this.filterForm = this.formBuilder.group({
      budget: [null],
      ligne: [null],
      ordre: [this.DEFAULT_FILTER.ordre],
      type: [this.DEFAULT_FILTER.type],
      count: [this.DEFAULT_FILTER.count]
    });
  }

  private loadUser(): void {
    const userData = localStorage.getItem('token-agr-data');
    this.user = userData ? JSON.parse(userData) : {};
    this.agentId = this.user.agent || null;
  }

  private setupPermissions(): void {
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
  }

  // === CHARGEMENT DES DONNÉES ===
  public loadBudgets(): void {
    this.budgetService.index(null, null, 'ACTIF', null).subscribe({
      next: (budgets) => {
        this.listBudget = budgets;
        this.budgets = this.transformBudgetsForSelect(budgets);
      },
      error: (error) => this.handleError('Erreur lors du chargement des budgets', error)
    });
  }

  private transformBudgetsForSelect(budgets: any[]): any[] {
    return budgets.map(budget => ({
      key: budget.id,
      value: `${budget.detail} ${budget.title}`
    }));
  }

  private loadData(): void {
    this.onFilter();
  }

  // === FILTRAGE ===
  onFilter(): void {
    this.isLoading = true;
    this.resetTotals();

    const filterData = { ...this.filterForm.getRawValue(), type: this.type };
    
    this.filterService.search(filterData, 'budget', this.agentId).subscribe({
      next: (response) => {
        this.processFilterResponse(response);
        this.isLoading = false;
      },
      error: (error) => {
        this.handleError('Erreur lors du filtrage', error);
        this.isLoading = false;
      }
    });
  }

  private processFilterResponse(response: any): void {
    this.datas = response.data || [];
    this.lignes = [...this.datas];
    this.calculateTotals();
  }

  onResetFilterForm(): void {
    this.filterForm.reset();
    this.filterForm.patchValue(this.DEFAULT_FILTER);
    this.budgetSelected = null;
    this.ligneSelected = null;
    this.type = "TOUT";
    this.onFilter();
  }

  // === GESTION DES SÉLECTIONS ===
  onBudgetChange(budgetUuid: string): void {
    if (!budgetUuid) return;

    this.budgetService.show(budgetUuid).subscribe({
      next: (response) => {
        if (response?.data) {
          this.budgetSelected = response.data;
          this.type = 'LIGNE_BUDGET';
          this.loadBudgetLines(response.data.id);
        }
      },
      error: (error) => this.handleError('Erreur lors du chargement du budget', error)
    });
  }

  onLigneChange(ligne: any): void {
    this.ligneSelected = ligne;
    this.filterForm.patchValue({ ligne: ligne });
  }

  onChangeLoad(view: boolean, event: string): void {
    this.type = event;
    this.onFilter();
  }

  private loadBudgetLines(budgetId: number): void {
    const searchParams = {
      budget: budgetId,
      type: "TOUT",
      ordre: "ASC"
    };

    this.filterService.search(searchParams, 'budget', null).subscribe({
      next: (response) => {
        this.rowLignes = response?.data || [];
      },
      error: (error) => this.handleError('Erreur lors du chargement des lignes', error)
    });
  }

  // === CALCULS ET TOTAUX ===
  private initializeTotals(): BudgetTotals {
    return {
      dotation: 0,
      engagement: 0,
      disponible: 0,
      consommation: 0,
      depassement: 0
    };
  }

  private resetTotals(): void {
    this.totals = this.initializeTotals();
  }

  private calculateTotals(): void {
    this.resetTotals();
    
    this.datas.forEach(item => {
      this.totals.dotation += item.dotationBudgetaire || 0;
      this.totals.engagement += item.engagementCumule || 0;
      this.totals.disponible += item.disponibleBudget || 0;
      this.totals.consommation += item.montantConsommation || 0;
      this.totals.depassement += item.montantDepassement || 0;
    });
  }

  // === MÉTHODES UTILITAIRES ===
  getTauxConsommationClass(taux: number): string {
    const classes = {
      50: 'bg-success text-white',
      75: 'bg-warning text-white',
      90: 'bg-info text-white',
      100: 'bg-danger text-white'
    };

    for (const [threshold, className] of Object.entries(classes)) {
      if (taux <= Number(threshold)) return className;
    }
    return classes[100];
  }

  getTauxDepassementClass(taux: number): string {
    if (taux === 0) return 'bg-success text-white';
    if (taux <= 10) return 'bg-warning text-white';
    return 'bg-danger text-white';
  }

  customizeText = (data: any): string => {
    return data.value ? `${data.value.toLocaleString('fr-FR')} XOF` : '0 XOF';
  };

  // === ACTIONS ===
  show(data: LigneBudgetaire): void {
    this.router.navigate(['/admin/budget/ligne/show', data.uuid]);
  }

  printItem(data: LigneBudgetaire): void {
    console.log('Impression de:', data);
    // Implémentation à ajouter
  }

  onPrint(): void {
    // Implémentation de l'export PDF
    console.log('Export PDF demandé');
  }

  onExport(): void {
    // Implémentation de l'export Excel
    console.log('Export Excel demandé');
  }

  // === ÉVÉNEMENTS DATAGRID ===
  onRowPrepared(e: any): void {
    if (e.rowType === 'data' && e.data.disponibleBudget < 0) {
      e.rowElement.style.backgroundColor = '#ffe6e6';
    }
  }

  onCellPrepared(e: any): void {
    if (e.rowType === 'data' && 
        e.column.dataField === 'disponibleBudget' && 
        e.data.disponibleBudget < 0) {
      Object.assign(e.cellElement.style, {
        color: '#dc3545',
        fontWeight: 'bold'
      });
    }
  }

  onExporting(e: any): void {
    e.fileName = `lignes-budgetaires-${new Date().toISOString().split('T')[0]}`;
  }

  onToolbarPreparing(e: any): void {
    e.toolbarOptions.items.unshift({
      location: 'after',
      widget: 'dxButton',
      options: {
        icon: 'refresh',
        text: 'Actualiser',
        onClick: () => this.onFilter()
      }
    });
  }

  // === GESTION D'ERREURS ===
  private handleError(message: string, error: any): void {
    console.error(message, error);
    // Ici vous pourriez ajouter une notification toast ou autre
  }
}