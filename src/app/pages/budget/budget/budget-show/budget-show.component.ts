import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { DxTreeListComponent } from 'devextreme-angular';
import { exportDataGrid } from 'devextreme/pdf_exporter';
// import { jsPDF } from 'jspdf';
import Swal from 'sweetalert2';

// Services (gardez vos services existants)
import { BudgetService } from '@core/services/budget/budget.service';
import { PlanningBudgetService } from '@core/services/budget/planning-budget.service';
import { BesoinService } from '@core/services/budget/besoin.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { ServiceService } from '@core/services/setting/service.service';
import { Budget } from '@core/models/budget/budget';
import moment from 'moment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PrevisionAddComponent } from '@pages/budget/previsions/prevision-add/prevision-add.component';
import { PrevisionService } from '@core/services/budget/prevision.service';
import { AgentService } from '@core/services/rh/agent.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { ParametreGeneralService } from '@core/services/setting/parametre-general.service';

// Types simplifiés (dans le même fichier)

interface TreeNode {
  uuid?: string;
  uuid_?: string;
  ref?: string;
  description?: string;
  parent: number | string;
  code: string;
  libelle: string;
  budgetP: number;
  budgetV: number;
  budgetE?: number;
  t1: number;
  t2: number;
  t3: number;
  t4: number;
  v1: number;
  v2: number;
  v3: number;
  v4: number;
}

interface Summary {
  budgetP: number;
  budgetV: number;
  budgetE?: number;
}

type ViewType = 'PREVISIONAL' | 'VALIDATION' | 'PROPOSE' | 'COMPARED' | 'ENGAGED';
type DataType = 'TOUT' | 'CHARGES' | 'PRODUITS' | 'IMMOBILISATIONS';
type RouteType = 'show' | 'planning' | 'elaboration' | 'validation' | 'exercice';

@Component({
  selector: 'app-budget-show',
  templateUrl: './budget-show.component.html',
  styleUrls: ['./budget-show.component.scss']
})
export class BudgetShowComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild(DxTreeListComponent, { static: false }) dxTreeList: DxTreeListComponent;

  private destroy$ = new Subject<void>();

  // Propriétés principales
  uuid: string;
  type: RouteType;
  viewType: ViewType = 'PREVISIONAL';
  dataType: DataType = 'TOUT';

  // Données
  budget: Budget;
  planning: any;
  datasource: TreeNode[] = [];
  expandedRowKeys: string[] = [];

  agents: any[] = [];
  vehicules: any[] = [];
  ressources: any[] = [];
  projets: any[] = [];
  parametre: any;

  // État UI
  isLoading = false;
  showC = false;
  showP = false;
  showI = false;
  graphVisible = false;
  dataShow = false;
  edit = false;
  dataFiltre = false;

  // Formulaire
  filterForm: FormGroup;

  // Lookups
  directions: any[] = [];
  departements: any[] = [];
  services: any[] = [];

  // Résumés
  summaries = {
    charges: { budgetP: 0, budgetV: 0, budgetE: 0 },
    produits: { budgetP: 0, budgetV: 0, budgetE: 0 },
    immobilisations: { budgetP: 0, budgetV: 0, budgetE: 0 }
  };

  // Données du graphique
  chartData: any = [];

  // Constantes
  readonly MENU_OPTIONS = [
    { label: 'Budget proposé', value: 'PREVISIONAL' },
    { label: 'Budget validé', value: 'VALIDATION' },
    { label: 'Budget proposé vs validé', value: 'PROPOSE' }
  ];

  readonly QUARTERS = [
    { number: 1, label: '1er Trimestre', datafield: 't1' },
    { number: 2, label: '2e Trimestre', datafield: 't2' },
    { number: 3, label: '3e Trimestre', datafield: 't3' },
    { number: 4, label: '4e Trimestre', datafield: 't4' }
  ];

  readonly COMPARED_QUARTERS = [
    { number: 1, label: '1er Trimestre', datafieldP: 't1', datafieldV: 'v1', datafieldE: 'e1' },
    { number: 2, label: '2e Trimestre', datafieldP: 't2', datafieldV: 'v2', datafieldE: 'e2' },
    { number: 3, label: '3e Trimestre', datafieldP: 't3', datafieldV: 'v3', datafieldE: 'e3' },
    { number: 4, label: '4e Trimestre', datafieldP: 't4', datafieldV: 'v4', datafieldE: 'e4' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private modalService: NgbModal,
    private fb: FormBuilder,
    private budgetService: BudgetService,
    private planningBudgetService: PlanningBudgetService,
    private besoinService: BesoinService,
    private emitterService: EmitterService,
    private directionService: DirectionService,
    private departementService: DepartementService,
    private serviceService: ServiceService,
    private previsionService: PrevisionService,
    private agentService: AgentService,
    private vehiculeService: VehiculeService,
    private ressourceService: RessourceService,
    private projetService: ProjetService,
    private parametreService: ParametreGeneralService
  ) {
    this.initializeComponent();
  }

  ngOnInit(): void {
    this.setupSubscriptions();
    this.loadInitialData();
  }

  ngAfterViewInit(): void {
    // Plus besoin d'initialiser Chart.js
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    // Plus besoin de détruire Chart.js
  }

  // =========================
  // MÉTHODES D'INITIALISATION
  // =========================

  private initializeComponent(): void {
    this.extractRouteParams();
    this.buildFilterForm();
    this.setInitialViewType();
  }

  private extractRouteParams(): void {
    this.type = this.route.snapshot.params['type'] as RouteType;
    this.uuid = this.route.snapshot.params['id'];
  }

  private buildFilterForm(): void {
    this.filterForm = this.fb.group({
      type: ['PROPOSE'],
      structure: ['DIRECTION', [Validators.required]],
      direction: [null],
      departement: [null],
      service: [null],
      unite: [null]
    });
  }

  private setInitialViewType(): void {
    const viewTypeMap: Record<string, ViewType> = {
      'show': 'VALIDATION',
      'validation': 'VALIDATION',
      'exercice': 'COMPARED',
      'planning': 'PROPOSE'
    };

    this.viewType = viewTypeMap[this.type] || 'PREVISIONAL';
    this.edit = this.type === 'planning';
  }

  private setupSubscriptions(): void {
    this.emitterService.event
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => this.handleEmitterEvent(data));
  }

  private handleEmitterEvent(data: any): void {
    switch (data.action) {
      case 'TYPE':
      case 'PLANNING':
        this.location.back();
        break;
      case 'PREVISION':
        this.loadBudgetDetails();
        break;
    }
  }

  // =========================
  // CHARGEMENT DES DONNÉES
  // =========================

  private async loadInitialData(): Promise<void> {
    this.isLoading = true;
    try {
      await Promise.all([
        this.loadDirections(),
        this.loadBudgetDetails(),
        this.loadAgents(),
        this.loadVehicules(),
        this.loadRessources(),
        this.loadProjets(),
        this.loadParametres()
      ]);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      this.showError('Erreur lors du chargement des données');
    } finally {
      this.isLoading = false;
    }
  }

  // Nouvelles méthodes de chargement
  private async loadAgents(): Promise<void> {
    try {
      this.agents = await this.agentService.index(null, null, null, false, "budget").toPromise();
    } catch (error) {
      console.error('Erreur agents:', error);
    }
  }

  private async loadVehicules(): Promise<void> {
    try {
      this.vehicules = await this.vehiculeService.index(null, null, null, null, null, null, null, "budget").toPromise();
    } catch (error) {
      console.error('Erreur véhicules:', error);
    }
  }

  private async loadRessources(): Promise<void> {
    try {
      this.ressources = await this.ressourceService.index(null, null, null, null, null, "budget").toPromise();
    } catch (error) {
      console.error('Erreur ressources:', error);
    }
  }

  private async loadProjets(): Promise<void> {
    try {
      this.projets = await this.projetService.index(null, null, true, null, "budget").toPromise();
    } catch (error) {
      console.error('Erreur projets:', error);
    }
  }

  private async loadParametres(): Promise<void> {
    try {
      this.parametre = await this.parametreService.index().toPromise();
    } catch (error) {
      console.error('Erreur paramètres:', error);
    }
  }

  private async loadBudgetDetails(): Promise<void> {
    try {
      let response;

      switch (this.type) {
        case 'show':
        case 'validation':
        case 'exercice':
          response = await this.budgetService.show(this.uuid).toPromise();
          this.budget = response.data;
          this.processTreeData(this.budget.optionBudgets);
          break;

        case 'elaboration':
          response = await this.besoinService.show(this.uuid).toPromise();
          this.budget = response.data.list;
          this.planning = response.data;
          console.log('response.data. avant', response.data.optionBesoinBudgets);
          const optionBudgets: any[] = response.data.optionBesoinBudgets.map((item: any) => {
            const optionBudget = item;
            optionBudget.info = {
              ...optionBudget.info,
              uuid_option: item.uuid
            };
            return optionBudget;
          });
          this.processTreeData(optionBudgets);
          break;

        case 'planning':
          response = await this.planningBudgetService.show(this.uuid).toPromise();
          this.budget = response.data.budget;
          this.planning = response.data;
          this.setupPlanningForm(response.data);
          
          if (response.data && response.data.info) {
          // Création du tableau de données avec structure data[info[row]]
              const data = response.data.info.map((item: any, index: number) => {
                // Ajouter option_uuid pour chaque item comme dans l'ancien code
                item.uuid_option = item.uuid;
                
                return {
                  index: index,
                  info: item,                   
                };
              });              
              this.processTreeData(data);
            } else {             
              this.datasource = [];
            }              
          break;
      }

      this.calculateSummaries();
      this.updateChartData();

    } catch (error) {
      console.error('Erreur lors du chargement du budget:', error);
      throw error;
    }
  }

  private async loadDirections(): Promise<void> {
    try {
      this.directions = await this.directionService.index(null).toPromise();
    } catch (error) {
      console.error('Erreur directions:', error);
    }
  }

  // =========================
  // TRAITEMENT DES DONNÉES
  // =========================

  private processTreeData(optionBudgets: any[]): void {
    if (!optionBudgets || !optionBudgets.length) return;

    console.log('=== DÉBUT TRAITEMENT DES DONNÉES ===');
    console.log('Nombre d\'éléments à traiter:', optionBudgets.length);
    console.log('Type:', this.type, 'ViewType:', this.viewType);

    const groupedData = this.groupAccountData(optionBudgets);
    this.datasource = this.buildTreeStructure(groupedData);
    this.expandedRowKeys = this.datasource.map(item => item.code);

    // Debug de la structure finale
    this.debugDataStructure();
  }

  private getBudgetValue(item: any, type: 'P' | 'V' | 'E'): number {
    // Pour le type exercice, utiliser les montants directs de l'item
    if (this.type === 'exercice' && this.viewType === 'COMPARED') {
      return item[`montant${type}`] || 0;
    }

    // Pour le type planning, les données sont directement dans l'item (pas dans item.info)
    if (this.type === 'planning') {
       return item.info[`budget${type}`] || 0;
      // return item[`budget${type}`] || 0;
    }

    // Pour tous les autres cas, utiliser les budgets de info
    if (item.info) {
      return item.info[`budget${type}`] || 0;
    }

    // Fallback: essayer de récupérer directement depuis l'item
    return item[`budget${type}`] || 0;
  }

  private addQuarterValues(target: any, source: any): void {
    if (!source) return;
    target.t1 += source.t1 || 0;
    target.t2 += source.t2 || 0;
    target.t3 += source.t3 || 0;
    target.t4 += source.t4 || 0;
  }

  private filterByDataType(groupedData: Map<string, any>): Map<string, any> {
    const filtered = new Map();

    for (const [typeKey, typeGroup] of groupedData) {
      if (this.dataType === 'TOUT' || typeKey === this.dataType) {
        filtered.set(typeKey, typeGroup);
      }
    }

    return filtered;
  }

  // =========================
  // CALCULS ET SYNTHÈSES
  // =========================

  private calculateSummaries(): void {
    this.summaries = {
      charges: { budgetP: 0, budgetV: 0, budgetE: 0 },
      produits: { budgetP: 0, budgetV: 0, budgetE: 0 },
      immobilisations: { budgetP: 0, budgetV: 0, budgetE: 0 }
    };

    console.log('datasource', this.datasource);

    this.datasource.forEach(node => {
      if (node.parent === -1) {
        console.log('node',node)

        const type = this.getNodeType(node);
        console.log('type',type)
        if (type) {
          this.summaries[type].budgetP += node.budgetP;
          this.summaries[type].budgetV += node.budgetV;
          this.summaries[type].budgetE += node.budgetE || 0;
        }
      }
    });

    this.updateDisplayFlags();
  }

private getNodeType(node: TreeNode): 'charges' | 'produits' | 'immobilisations' | null {
  
  const code = parseInt(node.code, 10);
  if (isNaN(code)) return null;

  // Charges : Classe 6 (ex: "6", "60", "605", etc.)
  if ((code >= 600 && code <= 699) || code === 6) return 'charges';

  // Produits : Classe 7
  if ((code >= 700 && code <= 799) || code === 7) return 'produits';

  // Immobilisations : Classe 2
  if ((code >= 200 && code <= 299) || code === 2) return 'immobilisations';

  return null;
}

  private updateDisplayFlags(): void {
    this.showC = this.summaries.charges.budgetP > 0 || this.summaries.charges.budgetV > 0;
    this.showP = this.summaries.produits.budgetP > 0 || this.summaries.produits.budgetV > 0;
    this.showI = this.summaries.immobilisations.budgetP > 0 || this.summaries.immobilisations.budgetV > 0;
  }

  // =========================
  // GRAPHIQUES APEX CHARTS
  // =========================

  private updateChartData(): void {
    const totalsByQuarter = this.calculateQuarterlyTotals();

    // Données pour le graphique en barres trimestriel
    this.chartData = {
      quarterly: {
        categories: ['1er Trimestre', '2e Trimestre', '3e Trimestre', '4e Trimestre'],
        series: [
          {
            name: 'Budget Proposé',
            data: totalsByQuarter.proposed
          },
          {
            name: 'Budget Validé',
            data: totalsByQuarter.validated
          }
        ]
      },
      // Données pour le graphique donut des totaux
      donut: {
        labels: ['Budget Proposé', 'Budget Validé'],
        series: [
          totalsByQuarter.proposed.reduce((a, b) => a + b, 0),
          totalsByQuarter.validated.reduce((a, b) => a + b, 0)
        ]
      },
      // Données pour la répartition par type (Charges, Produits, Immobilisations)
      repartition: {
        labels: [],
        series: []
      }
    };

    // Calculer la répartition par type pour le donut
    this.updateRepartitionData();
  }

  private updateRepartitionData(): void {
    const labels = [];
    const seriesP = [];
    const seriesV = [];

    if (this.showC && (this.summaries.charges.budgetP > 0 || this.summaries.charges.budgetV > 0)) {
      labels.push('Charges');
      seriesP.push(this.summaries.charges.budgetP);
      seriesV.push(this.summaries.charges.budgetV);
    }

    if (this.showP && (this.summaries.produits.budgetP > 0 || this.summaries.produits.budgetV > 0)) {
      labels.push('Produits');
      seriesP.push(this.summaries.produits.budgetP);
      seriesV.push(this.summaries.produits.budgetV);
    }

    if (this.showI && (this.summaries.immobilisations.budgetP > 0 || this.summaries.immobilisations.budgetV > 0)) {
      labels.push('Immobilisations');
      seriesP.push(this.summaries.immobilisations.budgetP);
      seriesV.push(this.summaries.immobilisations.budgetV);
    }

    this.chartData.repartition = {
      labels: labels,
      seriesP: seriesP,
      seriesV: seriesV
    };
  }

  // Getters pour les graphiques
  get chartQuarterlySeries() {
    return this.chartData?.quarterly?.series || [];
  }

  get chartQuarterlyCategories() {
    return this.chartData?.quarterly?.categories || [];
  }

  get chartDonutLabels() {
    return this.chartData?.donut?.labels || [];
  }

  get chartDonutSeries() {
    return this.chartData?.donut?.series || [];
  }

  get chartRepartitionLabels() {
    return this.chartData?.repartition?.labels || [];
  }

  get chartRepartitionSeriesP() {
    return this.chartData?.repartition?.seriesP || [];
  }

  get chartRepartitionSeriesV() {
    return this.chartData?.repartition?.seriesV || [];
  }

  // Configuration des couleurs pour les graphiques
  get chartColors() {
    return ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  }

  get chartColorsProposed() {
    return ['#3b82f6', '#60a5fa', '#93c5fd'];
  }

  get chartColorsValidated() {
    return ['#ec4899', '#f472b6', '#f9a8d4'];
  }

  // =========================
  // GESTIONNAIRES D'ÉVÉNEMENTS
  // =========================

  onViewTypeChange(viewType: ViewType): void {
    this.viewType = viewType;
    this.processTreeData(this.budget?.optionBudgets || []);
  }

  onDataTypeChange(dataType: DataType): void {
    this.dataType = dataType;
    this.dataShow = true;
    this.processTreeData(this.budget?.optionBudgets || []);
  }

  onTreeNodeDoubleClick(event: any): void {
    const node = event.data;
    if (!node.uuid && !node.uuid_) {
      this.showWarning('Vous ne pouvez pas renseigner cette ligne, veuillez cliquer sur un compte auxiliaire ou un sous-compte !');
      return;
    }
    console.log('node', node);
    this.openDetailModal(node);
  }

  toggleGraph(): void {
    this.graphVisible = !this.graphVisible;
    if (this.graphVisible) {
      // Actualiser les données du graphique quand il devient visible
      setTimeout(() => this.updateChartData(), 100);
    }
  }

  onDirectionChange(directionUuid: string): void {
    this.filterForm.get('direction')?.setValue(directionUuid);
    this.loadDepartements(directionUuid);
  }

  onDepartementChange(departementUuid: string): void {
    this.filterForm.get('departement')?.setValue(departementUuid);
    this.loadServices(departementUuid);
  }

  async loadDepartements(directionUuid: string): Promise<void> {
    try {
      this.departements = await this.departementService.index(null, directionUuid).toPromise();
    } catch (error) {
      console.error('Erreur départements:', error);
    }
  }

  async loadServices(departementUuid: string): Promise<void> {
    try {
      this.services = await this.serviceService.index(null, null, departementUuid).toPromise();
    } catch (error) {
      console.error('Erreur services:', error);
    }
  }

  // =========================
  // ACTIONS
  // =========================

  async validateBudget(): Promise<void> {
    const confirmResult = await this.showConfirmation(
      this.type === 'validation' ? 'Voulez-vous valider ?' : 'Voulez-vous envoyer en validation ?'
    );

    if (confirmResult) {
      try {
        this.isLoading = true;
        await this.budgetService.validate({ uuid: this.budget.uuid }).toPromise();
        this.showSuccess('La validation a été effectuée avec succès !');
        this.location.back();
      } catch (error) {
        this.showError('Erreur lors de la validation');
      } finally {
        this.isLoading = false;
      }
    }
  }

  async exportToPDF(): Promise<void> {
    if (!this.dxTreeList) return;

    // const doc = new jsPDF();

    // try {
    //   await exportDataGrid({
    //     jsPDFDocument: doc,
    //     component: this.dxTreeList.instance,
    //     indent: 5,
    //   });

    //   doc.save(`budget-${this.budget.libelle}-${new Date().toISOString().split('T')[0]}.pdf`);
    // } catch (error) {
    //   this.showError('Erreur lors de l\'export PDF');
    // }
  }

  goBack(): void {
    this.location.back();
  }

  // =========================
  // MÉTHODES UTILITAIRES
  // =========================

  private setupPlanningForm(planningData: any): void {
    if (!planningData) return;

    this.filterForm.patchValue({
      structure: planningData.structure
    });

    if (planningData.structure === 'DIRECTION' && planningData.direction) {
      this.filterForm.get('direction')?.setValue(planningData.direction.uuid);
      this.loadDepartements(planningData.direction.uuid);
    }
  }

  private async openDetailModal(node: TreeNode): Promise<void> {
    try {
      this.isLoading = true;

      // Identifier l'UUID à utiliser selon le type
      const uuidToUse = this.type === 'elaboration' ? node.uuid_ : node.uuid;

      // Charger les prévisions selon le type
      let previsionResponse;
      if (this.type === 'elaboration') {
        previsionResponse = await this.previsionService.index(uuidToUse).toPromise();
      } else if (this.type === 'planning') {
        previsionResponse = await this.previsionService.index(uuidToUse, this.uuid, this.type).toPromise();
      } else if (this.type === 'show') {
        previsionResponse = await this.previsionService.index(uuidToUse, this.uuid, this.type, this.dataFiltre).toPromise();
      }

      if (previsionResponse) {
        // Traiter les données comme dans l'ancien code
        const dataSource = this.getPrevisions(previsionResponse);
        const dataSourceInfo = this.getPrevisionsInfo(previsionResponse);
        const totalSumary = this.getTotalPrevision(dataSource);

        // Préparer les informations pour le modal
        const info = {
          type: this.type,
          uuid: this.uuid,
          budget: this.budget,
          filtre: this.dataFiltre,
          agents: this.agents,
          circuit: this.budgetService.getType ? this.budgetService.getType() : null,
          prime: this.parametre?.prime || 0,
          vehicules: this.vehicules,
          ressources: this.ressources,
          projets: this.projets,
          dataSource: dataSource,
          dataSourceInfo: dataSourceInfo
        };

        console.log('node', node);
        // Configurer les services comme dans l'ancien code
        this.previsionService.setPrevision(node);
        this.budgetService.setBudget(this.budget);
        this.previsionService.setInfo(info);

        // Ouvrir le modal
        this.openModal(PrevisionAddComponent, "modal-basic-title", "xl", true, "static");
      }

    } catch (error) {
      console.error('Erreur lors de l\'ouverture du modal:', error);
      this.showError('Erreur lors du chargement des détails');
    } finally {
      this.isLoading = false;
    }
  }

  // Méthodes utilitaires (copiées de l'ancien code)
  private getPrevisions(res: any[]): any[] {
    const dataSource: any[] = [];
    res.forEach((p: any) => {
      const prevision = {
        uuid: p.uuid,
        local: p.local || null,
        projet: p.projet ? p.projet.uuid : null,
        convention: p.convention ? p.convention.uuid : null,
        libelleP: p.projet ? p.projet.libelle : null,
        libelleC: p.convention ? p.convention.libelle : "non-defini",
        agent: p.agent ? p.agent.uuid : null,
        libelleA: p.agent ? p.agent.title : null,
        frais_revision: p.frais_revision || null,
        motif: p.motif || null,
        frais_pneu: p.frais_pneu || null,
        autre_frais: p.autre_frais || null,
        ressource: p.ressource ? p.ressource.uuid : null,
        libelleR: p.ressource ? p.ressource.libelle : null,
        poste: p.poste || null,
        kilometre: p.kilometre || null,
        vehicule: p.vehicule ? p.vehicule.uuid : null,
        libelleV: p.vehicule ? p.vehicule.title : null,
        theme: p.theme || null,
        observation: p.observation || null,
        beneficiaire: p.beneficiaire || null,
        lieu: p.lieu || null,
        ville: p.ville || null,
        qte: p.qte || null,
        prix: p.prix || null,
        besoinBudget: p.besoinBudget ? p.besoinBudget.uuid : null,
        optionBesoinBudget: p.optionBesoinBudget ? p.optionBesoinBudget.uuid : null
      };

      if (p.periodes && p.periodes.length > 0) {
        p.periodes.forEach((period: any) => {
          prevision[`trimestre${period.numero}`] = period.montantP ? period.montantP : 0;
          prevision[`trimestreV${period.numero}`] = period.montantV ? period.montantV : period.montantP;
          prevision[`revision${period.numero}`] = period.fraisRevision ? period.fraisRevision : 0;
          prevision[`pneumatique${period.numero}`] = period.fraisPneu ? period.fraisPneu : 0;
          prevision[`reparation${period.numero}`] = period.autreFrais ? period.autreFrais : 0;
          prevision[`revisionV${period.numero}`] = period.fraisRevisionV ? period.fraisRevisionV : period.fraisRevision;
          prevision[`pneumatiqueV${period.numero}`] = period.fraisPneuV ? period.fraisPneuV : period.fraisPneu;
          prevision[`reparationV${period.numero}`] = period.autreFraisV ? period.autreFraisV : period.autreFrais;
          prevision[`montantMod${period.numero}`] = period.montantMod ? period.montantMod : 0;
          prevision[`montantModV${period.numero}`] = period.montantModV ? period.montantModV : period.montantMod;
          prevision[`tauxMod${period.numero}`] = period.tauxMod ? period.tauxMod : 0;
          prevision[`tauxModV${period.numero}`] = period.tauxModV ? period.tauxModV : period.tauxMod;
        });
      } else {
        // Initialiser les trimestres à 0 si pas de périodes
        for (let i = 1; i <= 12; i++) {
          prevision[`trimestre${i}`] = 0;
          prevision[`trimestreV${i}`] = 0;
          prevision[`revision${i}`] = 0;
          prevision[`pneumatique${i}`] = 0;
          prevision[`reparation${i}`] = 0;
          prevision[`revisionV${i}`] = 0;
          prevision[`pneumatiqueV${i}`] = 0;
          prevision[`reparationV${i}`] = 0;
          prevision[`tauxMod${i}`] = 0;
          prevision[`tauxModV${i}`] = 0;
          prevision[`montantMod${i}`] = 0;
          prevision[`montantModV${i}`] = 0;
        }
      }
      dataSource.push(prevision);
    });
    return dataSource;
  }

  private getPrevisionsInfo(res: any[]): any[] {
    const dataSourceInfo: any[] = [];
    res.forEach((p: any) => {
      dataSourceInfo.push(p.info);
    });
    return dataSourceInfo;
  }

  private getTotalPrevision(data: any[]): number {
    let totalSum = 0;
    data.forEach(item => {
      for (const key in item) {
        if (item.hasOwnProperty(key) && key.startsWith("trimestre")) {
          if (item[key] !== null) {
            totalSum += item[key];
          }
        }
      }
    });
    return totalSum;
  }

  // Remplacez la méthode modale existante par openModal
  private openModal(component: any, type: string, size: string, center: boolean, backdrop: any): void {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then(
      (result: any) => {
        // Recharger les données après fermeture du modal
        this.loadBudgetDetails();
      },
      reason => {
        // Modal fermé sans action
      }
    );
  }

  private showSuccess(message: string): void {
    Swal.fire('Succès', message, 'success');
  }

  private showError(message: string): void {
    Swal.fire('Erreur', message, 'error');
  }

  private showWarning(message: string): void {
    Swal.fire('Attention', message, 'warning');
  }

  private showConfirmation(message: string): Promise<boolean> {
    return Swal.fire({
      title: 'Confirmation',
      text: message,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Confirmer',
      cancelButtonText: 'Annuler'
    }).then(result => result.isConfirmed);
  }

  // =========================
  // GETTERS POUR LE TEMPLATE
  // =========================

  get pageTitle(): string {
    const titles: Record<string, string> = {
      show: 'DÉTAILS DU BUDGET',
      planning: 'DÉTAILS DU PLANNING BUDGET',
      elaboration: 'DÉTAILS DE L\'ÉLABORATION BUDGET',
      validation: 'VALIDATION DU BUDGET',
      exercice: 'EXERCICE BUDGÉTAIRE'
    };
    return titles[this.type] || 'DÉTAILS DU BUDGET';
  }

  get canValidate(): boolean {
    return (this.type === 'validation') ||
      (this.type === 'show' && this.budget?.validation) ||
      (this.type === 'planning' && this.planning?.list?.statut === 'FIN');
  }

  get isReadOnly(): boolean {
    return this.type === 'show' || this.type === 'validation' || this.type === 'exercice';
  }

  // Méthodes pour le template
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value || 0);
  }

  formatNumber(value: number): string {
    return new Intl.NumberFormat('fr-FR').format(value || 0);
  }

  getStatusClass(status: string): string {
    const classes: Record<string, string> = {
      'BROUILLON': 'badge-secondary',
      'EN_COURS': 'badge-info',
      'VALIDE': 'badge-success',
      'REJETE': 'badge-danger',
      'ACTIF': 'badge-primary'
    };
    return classes[status] || 'badge-secondary';
  }

  getValidationSteps(): any[] {
    if (this.type === 'show' && this.budget?.validation) {
      return this.budget.validation.optionValidations || [];
    }
    if (this.planning?.validation) {
      return this.planning.validation.optionValidations || [];
    }
    return [];
  }

  getElapsedTime(startDate: string): string {
    if (!startDate) return '';

    const start = new Date(startDate);
    const now = new Date();
    const diff = now.getTime() - start.getTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) {
      return `${days} jour${days > 1 ? 's' : ''}, ${hours}h${minutes}m`;
    }
    if (hours > 0) {
      return `${hours}h${minutes}m`;
    }
    return `${minutes}m`;
  }

  getSummaryTitle(type: string): string {
    if (this.type === 'exercice') {
      return `Dotations ${type.toLowerCase()} (validée / engagée)`;
    }
    return `Dotations ${type.toLowerCase()} (proposée / validée)`;
  }

  getSummaryValue(summary: Summary): string {
    if (this.type === 'exercice') {
      return `${this.formatNumber(summary.budgetV)} / ${this.formatNumber(summary.budgetE || 0)}`;
    }
    return `${this.formatNumber(summary.budgetP)} / ${this.formatNumber(summary.budgetV)}`;
  }

  private calculateQuarterlyTotals(): { proposed: number[]; validated: number[] } {
    const proposed = [0, 0, 0, 0];
    const validated = [0, 0, 0, 0];

    this.datasource.forEach(node => {
      if (node.parent === -1) {
        proposed[0] += node.t1;
        proposed[1] += node.t2;
        proposed[2] += node.t3;
        proposed[3] += node.t4;

        validated[0] += node.v1;
        validated[1] += node.v2;
        validated[2] += node.v3;
        validated[3] += node.v4;
      }
    });

    return { proposed, validated };
  }

  // Fonction pour personnaliser le texte des cellules DevExtreme
  formatCurrencyCell = (cellInfo: any) => {
    return this.formatNumber(cellInfo.value) + ' XOF';
  };

  /**
 * Obtenir la classe CSS pour le numéro d'étape de validation
 */
  getValidationStepClass(item: any, currentLevel: number): string {

    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'bg-success';
    }

    // Si l'étape est rejetée
    if (item?.etat === 'REJETE') {
      return 'bg-danger';
    }

    // Si c'est l'étape courante (en attente)
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'bg-warning';
    }

    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
      return 'bg-primary';
    }

    // Cas par défaut
    // return 'bg-secondary';
    return 'bg-primary';
  }

  /**
   * Obtenir la classe CSS pour le badge de validation
   */
  getValidationBadgeClass(item: any, currentLevel: number): string {
    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'bg-success-subtle text-success';
    }

    // Si l'étape est rejetée
    if (item?.etat === 'REJETE') {
      return 'bg-danger-subtle text-danger';
    }

    // Si c'est l'étape courante (en attente)
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'bg-warning-subtle text-warning';
    }

    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
      return 'bg-primary-subtle text-primary';
    }

    // Cas par défaut
    // return 'bg-secondary-subtle text-secondary';
    return 'bg-primary-subtle text-primary';
  }

  /**
   * Obtenir le statut d'affichage pour la validation
   */
  getValidationStatus(item: any, currentLevel: number): string {
    // Si l'étape est validée ou rejetée, afficher l'état réel
    if (item?.etat === 'VALIDE' || item?.etat === 'REJETE') {
      return item.etat;
    }

    // Si c'est l'étape courante
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'EN COURS';
    }

    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || !item?.etat) {
      return 'EN ATTENTE';
    }

    // Cas par défaut
    return item?.etat || 'EN ATTENTE';
  }

  /**
   * Obtenir la classe CSS pour la ligne de connexion
   */
  getConnectionLineClass(item: any, currentLevel: number): string {
    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'line-success';
    }

    // Si c'est l'étape courante
    if (item?.niveau === currentLevel) {
      return 'line-current';
    }

    // Cas par défaut
    return 'line-muted';
  }

  /**
   * Calculer la différence de temps depuis une date (temps réel)
   */
  getTimeDifference(date: string | Date): string {
    if (!date) return '';

    const startDate = moment(date);
    const now = moment();
    const diff = moment.duration(now.diff(startDate));

    const days = Math.floor(diff.asDays());
    const hours = diff.hours();
    const minutes = diff.minutes();
    const seconds = diff.seconds();

    let result = '';

    if (days > 0) {
      result += days === 1 ? '1 jour, ' : `${days} jours, `;
    }

    if (hours > 0) {
      result += `${hours} heure${hours > 1 ? 's' : ''}, `;
    }

    if (minutes > 0) {
      result += `${minutes} minute${minutes > 1 ? 's' : ''}, `;
    }

    if (seconds > 0 && days === 0 && hours === 0) {
      result += `${seconds} seconde${seconds > 1 ? 's' : ''}`;
    }

    return result.replace(/, $/, '') || '0 seconde';
  }

  /**
   * Calculer la différence de temps entre deux dates (statique)
   */
  getTimeDifferenceTwoDate(startDate: string | Date, endDate: string | Date): string {
    if (!startDate || !endDate) return '';

    const dateD = moment(startDate);
    const dateF = moment(endDate);
    const diff = moment.duration(dateF.diff(dateD));

    const days = Math.floor(diff.asDays());
    const hours = diff.hours();
    const minutes = diff.minutes();
    const seconds = diff.seconds();

    let result = '';

    if (days > 0) {
      result += days === 1 ? '1 jour, ' : `${days} jours, `;
    }

    if (hours > 0) {
      result += `${hours} heure${hours > 1 ? 's' : ''}, `;
    }

    if (minutes > 0) {
      result += `${minutes} minute${minutes > 1 ? 's' : ''}, `;
    }

    if (seconds > 0 && days === 0 && hours === 0) {
      result += `${seconds} seconde${seconds > 1 ? 's' : ''}`;
    }

    return result.replace(/, $/, '') || '0 seconde';
  }

  // =========================
  // MÉTHODES DE TRAITEMENT DES DONNÉES OHADA (CORRIGÉES)
  // =========================

  private groupAccountData(data: any[]): Map<string, any> {
    console.log('=== DÉBUT GROUPEMENT DONNÉES OHADA ===');
    console.log('Données d\'entrée:', data.length, 'éléments');

    // Structure finale : Type -> Classe -> Compte -> Sous-compte -> [Auxiliaire]
    const grouped = new Map();

    data.forEach((item, index) => {
      
      const info = item.info;
      if (!info) {
        console.warn(`Item ${index} sans info:`, item);
        return;
      }

      const budgetP = this.getBudgetValue(item, 'P');
      const budgetV = this.getBudgetValue(item, 'V');
      const budgetE = this.getBudgetValue(item, 'E');
      const trimestreP = info.trimestreP || { t1: 0, t2: 0, t3: 0, t4: 0 };
      const trimestreV = info.trimestreV || { t1: 0, t2: 0, t3: 0, t4: 0 };

      console.log(`Item ${index}: Type=${info.type}, ${item.budgetP}, ${item.budgetV} Budget P=${budgetP}, Budget V=${budgetV}`);

      // 1. Niveau TYPE
      const typeKey = info.type;
      if (!grouped.has(typeKey)) {
        grouped.set(typeKey, { type: typeKey, classes: new Map() });
      }
      const typeGroup = grouped.get(typeKey);

      // 2. Niveau CLASSE
      const classKey = info.numero_class;
      if (!typeGroup.classes.has(classKey)) {
        typeGroup.classes.set(classKey, {
          numero: info.numero_class,
          libelle: info.classe,
          comptes: new Map()
        });
      }
      const classGroup = typeGroup.classes.get(classKey);

      // 3. Niveau COMPTE
      const compteKey = info.numero_compte;
      if (!classGroup.comptes.has(compteKey)) {
        classGroup.comptes.set(compteKey, {
          numero: info.numero_compte,
          libelle: info.compte,
          sousComptes: new Map()
        });
      }
      const compteGroup = classGroup.comptes.get(compteKey);

      // 4. Niveau SOUS-COMPTE
      const sousCompteKey = info.numero_souCompte;
      if (!compteGroup.sousComptes.has(sousCompteKey)) {
        compteGroup.sousComptes.set(sousCompteKey, {
          numero: info.numero_souCompte,
          libelle: info.sousCompte,
          uuid: info.uuid,
          uuid_: info.uuid_option,
          description: info.description,
          ref: info.ref,
          auxiliaires: new Map(),
          // Valeurs directes du sous-compte (si pas d'auxiliaires)
          budgetP: 0,
          budgetV: 0,
          budgetE: 0,
          trimestreP: { t1: 0, t2: 0, t3: 0, t4: 0 },
          trimestreV: { t1: 0, t2: 0, t3: 0, t4: 0 }
        });
      }
      const sousCompteGroup = compteGroup.sousComptes.get(sousCompteKey);

      // 5. Niveau AUXILIAIRE ou valeurs directes
      if (info.numero_aux && info.compteAuxiliaire) {
        // Cas avec compte auxiliaire
        const auxKey = info.numero_aux;
        if (!sousCompteGroup.auxiliaires.has(auxKey)) {
          sousCompteGroup.auxiliaires.set(auxKey, {
            numero: info.numero_aux,
            libelle: info.compteAuxiliaire,
            uuid: info.uuid,
            uuid_: info.uuid_option,
            description: info.description,
            ref: info.ref,
            budgetP: 0,
            budgetV: 0,
            budgetE: 0,
            trimestreP: { t1: 0, t2: 0, t3: 0, t4: 0 },
            trimestreV: { t1: 0, t2: 0, t3: 0, t4: 0 }
          });
        }

        const auxGroup = sousCompteGroup.auxiliaires.get(auxKey);
        // Additionner au compte auxiliaire
        auxGroup.budgetP += budgetP;
        auxGroup.budgetV += budgetV;
        auxGroup.budgetE += budgetE;
        this.addQuarterValues(auxGroup.trimestreP, trimestreP);
        this.addQuarterValues(auxGroup.trimestreV, trimestreV);

      } else {
        // Cas sans compte auxiliaire - additionner directement au sous-compte
        sousCompteGroup.budgetP += budgetP;
        sousCompteGroup.budgetV += budgetV;
        sousCompteGroup.budgetE += budgetE;
        this.addQuarterValues(sousCompteGroup.trimestreP, trimestreP);
        this.addQuarterValues(sousCompteGroup.trimestreV, trimestreV);
      }
    });

    return this.calculateOhadaHierarchicalTotals(grouped);
  }

  private calculateOhadaHierarchicalTotals(grouped: Map<string, any>): Map<string, any> {
    console.log('=== CALCUL DES TOTAUX HIÉRARCHIQUES ===');

    grouped.forEach((typeGroup: any) => {
      typeGroup.classes.forEach((classGroup: any) => {
        // Initialiser les totaux de classe
        classGroup.budgetP = 0;
        classGroup.budgetV = 0;
        classGroup.budgetE = 0;
        classGroup.trimestreP = { t1: 0, t2: 0, t3: 0, t4: 0 };
        classGroup.trimestreV = { t1: 0, t2: 0, t3: 0, t4: 0 };

        classGroup.comptes.forEach((compteGroup: any) => {
          // Initialiser les totaux de compte
          compteGroup.budgetP = 0;
          compteGroup.budgetV = 0;
          compteGroup.budgetE = 0;
          compteGroup.trimestreP = { t1: 0, t2: 0, t3: 0, t4: 0 };
          compteGroup.trimestreV = { t1: 0, t2: 0, t3: 0, t4: 0 };

          compteGroup.sousComptes.forEach((sousCompteGroup: any) => {
            // Si le sous-compte a des auxiliaires, calculer le total à partir d'eux
            if (sousCompteGroup.auxiliaires.size > 0) {
              sousCompteGroup.budgetP = 0;
              sousCompteGroup.budgetV = 0;
              sousCompteGroup.budgetE = 0;
              sousCompteGroup.trimestreP = { t1: 0, t2: 0, t3: 0, t4: 0 };
              sousCompteGroup.trimestreV = { t1: 0, t2: 0, t3: 0, t4: 0 };

              sousCompteGroup.auxiliaires.forEach((auxGroup: any) => {
                sousCompteGroup.budgetP += auxGroup.budgetP;
                sousCompteGroup.budgetV += auxGroup.budgetV;
                sousCompteGroup.budgetE += auxGroup.budgetE;
                this.addQuarterValues(sousCompteGroup.trimestreP, auxGroup.trimestreP);
                this.addQuarterValues(sousCompteGroup.trimestreV, auxGroup.trimestreV);
              });
            }
            // Sinon, les valeurs directes du sous-compte sont déjà bonnes

            // Additionner le sous-compte au compte
            compteGroup.budgetP += sousCompteGroup.budgetP;
            compteGroup.budgetV += sousCompteGroup.budgetV;
            compteGroup.budgetE += sousCompteGroup.budgetE;
            this.addQuarterValues(compteGroup.trimestreP, sousCompteGroup.trimestreP);
            this.addQuarterValues(compteGroup.trimestreV, sousCompteGroup.trimestreV);
          });

          // Additionner le compte à la classe
          classGroup.budgetP += compteGroup.budgetP;
          classGroup.budgetV += compteGroup.budgetV;
          classGroup.budgetE += compteGroup.budgetE;
          this.addQuarterValues(classGroup.trimestreP, compteGroup.trimestreP);
          this.addQuarterValues(classGroup.trimestreV, compteGroup.trimestreV);
        });
      });
    });

    return grouped;
  }

  private buildTreeStructure(groupedData: Map<string, any>): TreeNode[] {
    console.log('=== CONSTRUCTION DE L\'ARBRE HIÉRARCHIQUE AVEC TRI ===');

    const treeNodes: TreeNode[] = [];
    const dataToProcess = this.filterByDataType(groupedData);

    // Map pour éviter les doublons - utilise le numero comme clé
    const nodeMap = new Map<number, TreeNode>();

    // Parcourir tous les types
    dataToProcess.forEach((typeGroup: any) => {
      // Trier les classes par numéro croissant
      const classesArray = Array.from(typeGroup.classes.entries());
      const sortedClasses = classesArray.sort(([a], [b]) => parseInt(a) - parseInt(b));

      sortedClasses.forEach(([, classGroup]: [string, any]) => {
        // 1. CLASSE (niveau racine, parent = -1)
        const classNumero = classGroup.numero;

        if (!nodeMap.has(classNumero)) {
          const classNode: TreeNode = {
            parent: -1,
            code: classNumero.toString(),
            libelle: classGroup.libelle,
            budgetP: classGroup.budgetP || 0,
            budgetV: classGroup.budgetV || 0,
            budgetE: classGroup.budgetE || 0,
            t1: classGroup.trimestreP?.t1 || 0,
            t2: classGroup.trimestreP?.t2 || 0,
            t3: classGroup.trimestreP?.t3 || 0,
            t4: classGroup.trimestreP?.t4 || 0,
            v1: classGroup.trimestreV?.t1 || 0,
            v2: classGroup.trimestreV?.t2 || 0,
            v3: classGroup.trimestreV?.t3 || 0,
            v4: classGroup.trimestreV?.t4 || 0
          };

          nodeMap.set(classNumero, classNode);
          treeNodes.push(classNode);
          console.log(`Classe ajoutée: ${classNode.code} - ${classNode.libelle} (P:${classNode.budgetP})`);
        } else {
          // Si la classe existe déjà, additionner les valeurs
          const existingClass = nodeMap.get(classNumero)!;
          existingClass.budgetP += classGroup.budgetP || 0;
          existingClass.budgetV += classGroup.budgetV || 0;
          existingClass.budgetE += classGroup.budgetE || 0;
          existingClass.t1 += classGroup.trimestreP?.t1 || 0;
          existingClass.t2 += classGroup.trimestreP?.t2 || 0;
          existingClass.t3 += classGroup.trimestreP?.t3 || 0;
          existingClass.t4 += classGroup.trimestreP?.t4 || 0;
          existingClass.v1 += classGroup.trimestreV?.t1 || 0;
          existingClass.v2 += classGroup.trimestreV?.t2 || 0;
          existingClass.v3 += classGroup.trimestreV?.t3 || 0;
          existingClass.v4 += classGroup.trimestreV?.t4 || 0;
          console.log(`Classe fusionnée: ${existingClass.code} - Total P:${existingClass.budgetP}`);
        }

        // 2. COMPTES (parent = classe) - Trier par numéro croissant
        const comptesArray = Array.from(classGroup.comptes.entries());
        const sortedComptes = comptesArray.sort(([a], [b]) => parseInt(a) - parseInt(b));

        sortedComptes.forEach(([, compteGroup]: [string, any]) => {
          const compteNumero = compteGroup.numero;

          if (!nodeMap.has(compteNumero)) {
            const compteNode: TreeNode = {
              parent: classNumero,
              code: compteNumero.toString(),
              libelle: compteGroup.libelle,
              budgetP: compteGroup.budgetP || 0,
              budgetV: compteGroup.budgetV || 0,
              budgetE: compteGroup.budgetE || 0,
              t1: compteGroup.trimestreP?.t1 || 0,
              t2: compteGroup.trimestreP?.t2 || 0,
              t3: compteGroup.trimestreP?.t3 || 0,
              t4: compteGroup.trimestreP?.t4 || 0,
              v1: compteGroup.trimestreV?.t1 || 0,
              v2: compteGroup.trimestreV?.t2 || 0,
              v3: compteGroup.trimestreV?.t3 || 0,
              v4: compteGroup.trimestreV?.t4 || 0
            };

            nodeMap.set(compteNumero, compteNode);
            treeNodes.push(compteNode);
            console.log(`  Compte ajouté: ${compteNode.code} - ${compteNode.libelle} (P:${compteNode.budgetP})`);
          } else {
            // Si le compte existe déjà, additionner les valeurs
            const existingCompte = nodeMap.get(compteNumero)!;
            existingCompte.budgetP += compteGroup.budgetP || 0;
            existingCompte.budgetV += compteGroup.budgetV || 0;
            existingCompte.budgetE += compteGroup.budgetE || 0;
            existingCompte.t1 += compteGroup.trimestreP?.t1 || 0;
            existingCompte.t2 += compteGroup.trimestreP?.t2 || 0;
            existingCompte.t3 += compteGroup.trimestreP?.t3 || 0;
            existingCompte.t4 += compteGroup.trimestreP?.t4 || 0;
            existingCompte.v1 += compteGroup.trimestreV?.t1 || 0;
            existingCompte.v2 += compteGroup.trimestreV?.t2 || 0;
            existingCompte.v3 += compteGroup.trimestreV?.t3 || 0;
            existingCompte.v4 += compteGroup.trimestreV?.t4 || 0;
            console.log(`  Compte fusionné: ${existingCompte.code} - Total P:${existingCompte.budgetP}`);
          }

          // 3. SOUS-COMPTES (parent = compte) - Trier par numéro croissant
          const sousComptesArray = Array.from(compteGroup.sousComptes.entries());
          const sortedSousComptes = sousComptesArray.sort(([a], [b]) => parseInt(a) - parseInt(b));

          sortedSousComptes.forEach(([, sousCompteGroup]: [string, any]) => {
            const sousCompteNumero = sousCompteGroup.numero;

            if (!nodeMap.has(sousCompteNumero)) {
              const sousCompteNode: TreeNode = {
                uuid: sousCompteGroup.uuid,
                uuid_: sousCompteGroup.uuid_,
                ref: sousCompteGroup.ref,
                description: sousCompteGroup.description,
                parent: compteNumero,
                code: sousCompteNumero.toString(),
                libelle: sousCompteGroup.libelle,
                budgetP: sousCompteGroup.budgetP || 0,
                budgetV: sousCompteGroup.budgetV || 0,
                budgetE: sousCompteGroup.budgetE || 0,
                t1: sousCompteGroup.trimestreP?.t1 || 0,
                t2: sousCompteGroup.trimestreP?.t2 || 0,
                t3: sousCompteGroup.trimestreP?.t3 || 0,
                t4: sousCompteGroup.trimestreP?.t4 || 0,
                v1: sousCompteGroup.trimestreV?.t1 || 0,
                v2: sousCompteGroup.trimestreV?.t2 || 0,
                v3: sousCompteGroup.trimestreV?.t3 || 0,
                v4: sousCompteGroup.trimestreV?.t4 || 0
              };

              nodeMap.set(sousCompteNumero, sousCompteNode);
              treeNodes.push(sousCompteNode);
              console.log(`    Sous-compte ajouté: ${sousCompteNode.code} - ${sousCompteNode.libelle} (P:${sousCompteNode.budgetP})`);
            } else {
              // Si le sous-compte existe déjà, additionner les valeurs
              const existingSousCompte = nodeMap.get(sousCompteNumero)!;
              existingSousCompte.budgetP += sousCompteGroup.budgetP || 0;
              existingSousCompte.budgetV += sousCompteGroup.budgetV || 0;
              existingSousCompte.budgetE += sousCompteGroup.budgetE || 0;
              existingSousCompte.t1 += sousCompteGroup.trimestreP?.t1 || 0;
              existingSousCompte.t2 += sousCompteGroup.trimestreP?.t2 || 0;
              existingSousCompte.t3 += sousCompteGroup.trimestreP?.t3 || 0;
              existingSousCompte.t4 += sousCompteGroup.trimestreP?.t4 || 0;
              existingSousCompte.v1 += sousCompteGroup.trimestreV?.t1 || 0;
              existingSousCompte.v2 += sousCompteGroup.trimestreV?.t2 || 0;
              existingSousCompte.v3 += sousCompteGroup.trimestreV?.t3 || 0;
              existingSousCompte.v4 += sousCompteGroup.trimestreV?.t4 || 0;

              // Mettre à jour les métadonnées si elles manquent
              if (!existingSousCompte.uuid && sousCompteGroup.uuid) {
                existingSousCompte.uuid = sousCompteGroup.uuid;
                existingSousCompte.uuid_ = sousCompteGroup.uuid_;
                existingSousCompte.ref = sousCompteGroup.ref;
                existingSousCompte.description = sousCompteGroup.description;
              }
              console.log(`    Sous-compte fusionné: ${existingSousCompte.code} - Total P:${existingSousCompte.budgetP}`);
            }

            // 4. AUXILIAIRES (parent = sous-compte) - Trier par numéro croissant
            const auxiliairesArray = Array.from(sousCompteGroup.auxiliaires.entries());
            const sortedAuxiliaires = auxiliairesArray.sort(([a], [b]) => parseInt(a) - parseInt(b));

            sortedAuxiliaires.forEach(([, auxGroup]: [string, any]) => {
              const auxNumero = auxGroup.numero;

              if (!nodeMap.has(auxNumero)) {
                const auxNode: TreeNode = {
                  uuid: auxGroup.uuid,
                  uuid_: auxGroup.uuid_,
                  ref: auxGroup.ref,
                  description: auxGroup.description,
                  parent: sousCompteNumero,
                  code: auxNumero.toString(),
                  libelle: auxGroup.libelle,
                  budgetP: auxGroup.budgetP || 0,
                  budgetV: auxGroup.budgetV || 0,
                  budgetE: auxGroup.budgetE || 0,
                  t1: auxGroup.trimestreP?.t1 || 0,
                  t2: auxGroup.trimestreP?.t2 || 0,
                  t3: auxGroup.trimestreP?.t3 || 0,
                  t4: auxGroup.trimestreP?.t4 || 0,
                  v1: auxGroup.trimestreV?.t1 || 0,
                  v2: auxGroup.trimestreV?.t2 || 0,
                  v3: auxGroup.trimestreV?.t3 || 0,
                  v4: auxGroup.trimestreV?.t4 || 0
                };

                nodeMap.set(auxNumero, auxNode);
                treeNodes.push(auxNode);
                console.log(`      Auxiliaire ajouté: ${auxNode.code} - ${auxNode.libelle} (P:${auxNode.budgetP})`);
              } else {
                // Si l'auxiliaire existe déjà, additionner les valeurs
                const existingAux = nodeMap.get(auxNumero)!;
                existingAux.budgetP += auxGroup.budgetP || 0;
                existingAux.budgetV += auxGroup.budgetV || 0;
                existingAux.budgetE += auxGroup.budgetE || 0;
                existingAux.t1 += auxGroup.trimestreP?.t1 || 0;
                existingAux.t2 += auxGroup.trimestreP?.t2 || 0;
                existingAux.t3 += auxGroup.trimestreP?.t3 || 0;
                existingAux.t4 += auxGroup.trimestreP?.t4 || 0;
                existingAux.v1 += auxGroup.trimestreV?.t1 || 0;
                existingAux.v2 += auxGroup.trimestreV?.t2 || 0;
                existingAux.v3 += auxGroup.trimestreV?.t3 || 0;
                existingAux.v4 += auxGroup.trimestreV?.t4 || 0;

                // Mettre à jour les métadonnées si elles manquent
                if (!existingAux.uuid && auxGroup.uuid) {
                  existingAux.uuid = auxGroup.uuid;
                  existingAux.uuid_ = auxGroup.uuid_;
                  existingAux.ref = auxGroup.ref;
                  existingAux.description = auxGroup.description;
                }
                console.log(`      Auxiliaire fusionné: ${existingAux.code} - Total P:${existingAux.budgetP}`);
              }
            });
          });
        });
      });
    });

    console.log(`=== ARBRE INITIAL: ${treeNodes.length} nœuds ===`);

    // TRI FINAL DE TOUS LES NŒUDS PAR CODE NUMÉRIQUE
    // Utilisation d'un tri plus robuste qui gère les codes numériques correctement
    treeNodes.sort((a, b) => {
      const numA = parseInt(a.code) || 0;
      const numB = parseInt(b.code) || 0;

      // Si les deux sont des nombres valides, comparer numériquement
      if (!isNaN(numA) && !isNaN(numB)) {
        return numA - numB;
      }

      // Sinon, tri lexicographique comme fallback
      return a.code.localeCompare(b.code, undefined, { numeric: true });
    });

    console.log(`=== ARBRE TRIÉ: ${treeNodes.length} nœuds ===`);

    // Vérification finale des codes uniques
    const finalCodes = treeNodes.map(n => n.code);
    const uniqueFinalCodes = new Set(finalCodes);

    if (finalCodes.length !== uniqueFinalCodes.size) {
      console.error('❌ CODES ENCORE DUPLIQUÉS!');
      const duplicates = finalCodes.filter((code, index) => finalCodes.indexOf(code) !== index);
      console.error('Codes dupliqués:', [...new Set(duplicates)]);

      // Supprimer les doublons en gardant le premier (après tri)
      const uniqueNodes: TreeNode[] = [];
      const seenCodes = new Set();

      treeNodes.forEach(node => {
        if (!seenCodes.has(node.code)) {
          seenCodes.add(node.code);
          uniqueNodes.push(node);
        }
      });

      console.log(`Nœuds après dédoublonnage: ${uniqueNodes.length}`);
      return uniqueNodes;
    } else {
      console.log('✅ Tous les codes sont uniques');
    }

    // Vérification des totaux parent-enfant
    this.verifyParentChildTotals(treeNodes);

    // Affichage de la structure triée pour vérification
    this.debugSortedDataStructure(treeNodes);

    return treeNodes;
  }

  // Nouvelle méthode pour afficher la structure triée
  private debugSortedDataStructure(treeNodes: TreeNode[]): void {
    console.log('=== STRUCTURE FINALE TRIÉE ===');
    console.log('Nombre total de nœuds:', treeNodes.length);

    // Afficher les 20 premiers codes pour vérifier le tri
    const sortedCodes = treeNodes.map(n => parseInt(n.code)).sort((a, b) => a - b);
    console.log('Les 20 premiers codes triés:', sortedCodes.slice(0, 20));

    // Vérifier que le tri est correct
    let isSorted = true;
    for (let i = 1; i < sortedCodes.length; i++) {
      if (sortedCodes[i] < sortedCodes[i - 1]) {
        isSorted = false;
        console.error(`❌ Erreur de tri entre ${sortedCodes[i - 1]} et ${sortedCodes[i]}`);
        break;
      }
    }

    if (isSorted) {
      console.log('✅ Tri correct par ordre croissant');
    }

    // Afficher la hiérarchie triée
    const rootNodes = treeNodes
      .filter(node => node.parent === -1)
      .sort((a, b) => parseInt(a.code) - parseInt(b.code));

    console.log(`\n📊 HIÉRARCHIE FINALE TRIÉE - ${rootNodes.length} classes racines:`);

    rootNodes.forEach(root => {
      console.log(`\n📁 CLASSE ${root.code}: ${root.libelle} (P: ${root.budgetP})`);
      this.displayChildrenRecursiveSorted(root.code, 1, treeNodes);
    });
  }

  // Version triée de l'affichage récursif
  private displayChildrenRecursiveSorted(parentCode: string, level: number, allNodes: TreeNode[]): void {
    const children = allNodes
      .filter(node => node.parent.toString() === parentCode)
      .sort((a, b) => parseInt(a.code) - parseInt(b.code)); // Tri des enfants

    const indent = '  '.repeat(level);
    const icons = ['📄', '📝', '🔗'];
    const icon = icons[Math.min(level - 1, icons.length - 1)];

    children.forEach(child => {
      console.log(`${indent}${icon} ${child.code}: ${child.libelle} (P: ${child.budgetP})`);
      this.displayChildrenRecursiveSorted(child.code, level + 1, allNodes);
    });
  }

  private verifyParentChildTotals(treeNodes: TreeNode[]): void {
    console.log('=== VÉRIFICATION DES TOTAUX PARENT-ENFANT ===');

    // Récupérer tous les nœuds parents
    const allParentCodes = [...new Set(treeNodes.map(n => n.parent))].filter(p => p !== -1);

    allParentCodes.forEach(parentCodeNum => {
      const parentCode = parentCodeNum.toString();
      const parent = treeNodes.find(n => n.code === parentCode);
      if (!parent) return;

      const children = treeNodes.filter(child => child.parent.toString() === parentCode);

      if (children.length > 0) {
        const totalChildrenP = children.reduce((sum, child) => sum + (child.budgetP || 0), 0);
        const totalChildrenV = children.reduce((sum, child) => sum + (child.budgetV || 0), 0);

        const diffP = Math.abs(parent.budgetP - totalChildrenP);
        const diffV = Math.abs(parent.budgetV - totalChildrenV);

        if (diffP > 0.01 || diffV > 0.01) {
          console.error(`❌ DIFFÉRENCE pour ${parent.code} - ${parent.libelle}:`);
          console.error(`   Parent: P=${parent.budgetP}, V=${parent.budgetV}`);
          console.error(`   Enfants (${children.length}): P=${totalChildrenP}, V=${totalChildrenV}`);
          console.error(`   Différence: P=${diffP}, V=${diffV}`);
        } else {
          console.log(`✅ ${parent.code}: Totaux cohérents (${children.length} enfants)`);
        }
      }
    });
  }

  private debugDataStructure(): void {
    console.log('=== STRUCTURE FINALE DES DONNÉES ===');
    console.log('Nombre total de nœuds:', this.datasource.length);

    // Vérifier l'unicité des codes
    const codes = this.datasource.map(n => n.code);
    const uniqueCodes = new Set(codes);

    console.log(`Codes totaux: ${codes.length}, Codes uniques: ${uniqueCodes.size}`);

    if (codes.length !== uniqueCodes.size) {
      console.error('❌ CODES DUPLIQUÉS DÉTECTÉS dans datasource finale!');
      const duplicates = codes.filter((code, index) => codes.indexOf(code) !== index);
      console.error('Codes dupliqués:', [...new Set(duplicates)]);
    } else {
      console.log('✅ Tous les codes sont uniques dans datasource finale');
    }

    // Afficher la hiérarchie proprement
    const rootNodes = this.datasource.filter(node => node.parent === -1);
    console.log(`\n📊 HIÉRARCHIE FINALE - ${rootNodes.length} classes racines:`);

    rootNodes.forEach(root => {
      console.log(`\n📁 CLASSE ${root.code}: ${root.libelle} (P: ${root.budgetP})`);
      this.displayChildrenRecursive(root.code, 1);
    });
  }

  private displayChildrenRecursive(parentCode: string, level: number): void {
    const children = this.datasource.filter(node => node.parent.toString() === parentCode);
    const indent = '  '.repeat(level);
    const icons = ['📄', '📝', '🔗'];
    const icon = icons[Math.min(level - 1, icons.length - 1)];

    children.forEach(child => {
      console.log(`${indent}${icon} ${child.code}: ${child.libelle} (P: ${child.budgetP})`);
      this.displayChildrenRecursive(child.code, level + 1);
    });
  }
}