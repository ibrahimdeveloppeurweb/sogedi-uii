import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { Subject, takeUntil, forkJoin } from 'rxjs';
import { BudgetService } from '@core/services/budget/budget.service';
import { LigneService } from '@core/services/budget/ligne.service';
import { Globals } from '@core/helpers/globals';
import { Ligne } from '@core/models/budget/ligne';
import { Mission } from '@core/models/rh/mission';

interface Devis {
  uuid: string;
  referenceCommande: string;
  referenceBonCommande: string;
  description: string;
  date: Date;
  dateValidation?: Date;
  montantTotal: number;
  montantPaye: number;
  resteAPayer: number;
  statut?: string;
}

interface Engagement {
  type: 'MISSION' | 'DEVIS';
  data: Mission | Devis;
}

interface StatistiquesLigne {
  dotationBudgetaire: number;
  engagementsCumules: number;
  disponibleBudget: number;
  tauxConsommation: number;
  nombreMissions: number;
  nombreDevis: number;
  montantTotalMissions: number;
  montantTotalDevis: number;
}

@Component({
  selector: 'app-ligne-budgetaire-show',
  templateUrl: './ligne-budgetaire-show.component.html',
  styleUrls: ['./ligne-budgetaire-show.component.scss']
})
export class LigneBudgetaireShowComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Données principales
  ligne: Ligne;
  missions: Mission[] = [];
  devis: Devis[] = [];
  statistiques: StatistiquesLigne;

  // État UI
  isLoading = false;
  activeTab = 'MISSION';
  dtOptions: any = {};

  // Configuration des onglets
  readonly TABS = [
    {
      id: 'MISSION',
      label: 'MISSIONS',
      icon: 'ri-car-fill',
      color: 'primary'
    },
    {
      id: 'DEVIS',
      label: 'DEVIS',
      icon: 'ri-wallet-line',
      color: 'info'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private budgetService: BudgetService,
    private ligneService: LigneService
  ) { }

  ngOnInit(): void {
    this.dtOptions = Globals.dataTable;
    this.loadLigneDetails();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // =========================
  // CHARGEMENT DES DONNÉES
  // =========================

  private async loadLigneDetails(): Promise<void> {
    const ligneId = this.route.snapshot.params['id'];
    if (!ligneId) {
      console.error('ID de ligne budgétaire manquant');
      return;
    }

    this.isLoading = true;

    try {
      // Charger les données de base de la ligne
      const ligneResponse = await this.budgetService.getSingleOption(ligneId).toPromise();

      console.log('ligneResponse', ligneResponse)
      if (ligneResponse?.data) {
        this.ligne = ligneResponse.data;
        this.calculateStatistiques();

        // Charger les engagements
        await this.loadEngagements();
      }
    } catch (error) {
      console.error('Erreur lors du chargement de la ligne budgétaire:', error);
    } finally {
      this.isLoading = false;
    }
  }

  private async loadEngagements(): Promise<void> {
    if (!this.ligne?.info?.ligneUuid) return;

    try {
      const response = await this.ligneService.show(this.ligne.info.ligneUuid).toPromise();
      console.log('response', response)

      if (response?.data?.options && Array.isArray(response.data.options)) {
        // console.log('response.data.options',response['data'].options)
        this.processMissions(response['data'].options);
        this.processDevis(response['data'].options);
        this.updateStatistiques();
      }
    } catch (error) {
      console.error('Erreur lors du chargement des engagements:', error);
    }
  }

  private processMissions(options: any): void {
    this.missions = [];

    options.forEach(option => {
      if (option.missions && Array.isArray(option.missions)) {
        option.missions.forEach(mission => {
          this.missions.push({
            uuid: mission.uuid,
            code: mission.code || 'Non défini',
            title: mission.title || 'Non défini',
            text: mission.text || 'Non défini',
            create: mission.create || 'Non défini',
            createdAt: mission.createdAt,
            montantPrime: mission.montantPrime || 0,
            montantCarbu: mission.montantCarbu || 0,
            montant: mission.montant || 0,
            statut: mission.statut,
            dateDebut: mission.dateDebut,
            dateFin: mission.dateFin
          });
        });
      }
    });
  }

  private processDevis(options: any): void {
    this.devis = [];

    options.forEach(option => {
      if (option.devis && Array.isArray(option.devis)) {
        option.devis.forEach(devis => {
          this.devis.push({
            uuid: devis.uuid,
            referenceCommande: devis.referenceCommande || 'Non défini',
            referenceBonCommande: devis.referenceBonCommande || 'Non défini',
            description: devis.description || 'Non défini',
            date: devis.date,
            dateValidation: devis.dateValidation,
            montantTotal: devis.montantTotal || 0,
            montantPaye: devis.montantPaye || 0,
            resteAPayer: devis.resteAPayer || 0,
            statut: devis.statut
          });
        });
      }
    });
  }

  // =========================
  // CALCULS ET STATISTIQUES
  // =========================

  private calculateStatistiques(): void {
    if (!this.ligne) return;

    const dotation = this.ligne.montantV || 0;
    const engages = this.ligne.montantE || 0;
    const disponible = dotation - engages;
    const tauxConsommation = dotation > 0 ? (engages / dotation) * 100 : 0;

    this.statistiques = {
      dotationBudgetaire: dotation,
      engagementsCumules: engages,
      disponibleBudget: disponible,
      tauxConsommation: Math.round(tauxConsommation * 100) / 100,
      nombreMissions: 0,
      nombreDevis: 0,
      montantTotalMissions: 0,
      montantTotalDevis: 0
    };

    console.log('this.ligne', this.ligne)
    console.log('this.statistiques', this.statistiques)
  }

  private updateStatistiques(): void {
    if (!this.statistiques) return;

    // Statistiques missions
    this.statistiques.nombreMissions = this.missions.length;
    this.statistiques.montantTotalMissions = this.missions.reduce(
      (total, mission) => total + (mission.montant || 0), 0
    );

    // Statistiques devis
    this.statistiques.nombreDevis = this.devis.length;
    this.statistiques.montantTotalDevis = this.devis.reduce(
      (total, devis) => total + (devis.montantTotal || 0), 0
    );
  }

  // =========================
  // GESTIONNAIRES D'ÉVÉNEMENTS
  // =========================

  onChangeTab(tabId: string) {
    this.activeTab = tabId;
  }

  onMissionDetails(mission: Mission): void {
    console.log('Détails mission:', mission);
    this.router.navigateByUrl(`/admin/rh/missions/show/${mission.uuid}`)    
  }

  onDevisDetails(devis: Devis): void {
    console.log('Détails devis:', devis);
    // Implémenter la navigation vers les détails de devis
  }

  
  onPrintDevis(devis: Devis): void {
    console.log('Imprimer devis:', devis);
    // Implémenter l'impression de devis
  }

  onAutorisation(devis: Devis): void {
    console.log('Autorisation d\'engagement:', devis);
    // Implémenter l'autorisation d'engagement
  }

  exportData(): void {
    const data = {
      ligne: this.ligne,
      missions: this.missions,
      devis: this.devis,
      statistiques: this.statistiques
    };

    console.log('Export des données:', data);
    // Implémenter l'export (PDF, Excel, etc.)
  }

  goBack(): void {
    this.location.back();
  }

  // =========================
  // MÉTHODES UTILITAIRES
  // =========================

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('fr-FR').format(value || 0);
  }

  customizePayeText = (data: any): string => {
    return `Total Payé: ${this.formatCurrency(data.value)} XOF`;
  }

  customizeResteText = (data: any): string => {
    const color = data.value > 0 ? 'text-warning' : 'text-success';
    return `Reste à Payer: ${this.formatCurrency(data.value)} XOF`;
  }

  formatDate(date: Date | string): string {
    if (!date) return 'Non défini';
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getStatutClass(statut: string): string {
    const classes = {
      'EN_COURS': 'badge-info',
      'VALIDE': 'badge-success',
      'REJETE': 'badge-danger',
      'TERMINE': 'badge-secondary',
      'ANNULE': 'badge-warning'
    };
    return classes[statut] || 'badge-secondary';
  }

  getTauxConsommationClass(taux: number): string {
    if (taux <= 50) return 'text-success';
    if (taux <= 75) return 'text-warning';
    if (taux <= 90) return 'text-info';
    return 'text-danger';
  }

  getDisponibleClass(montant: number): string {
    if (montant > 0) return 'text-success';
    if (montant === 0) return 'text-warning';
    return 'text-danger';
  }

  customizeTotalText = (data: any): string => {
    return `Total: ${this.formatCurrency(data.value)} XOF`;
  }

  // Getters pour le template
  get pageTitle(): string {
    return `Détails de la ligne budgétaire ${this.ligne?.libelleLigne || ''}`;
  }

  get hasMissions(): boolean {
    return this.missions && this.missions.length > 0;
  }

  get hasDevis(): boolean {
    return this.devis && this.devis.length > 0;
  }

  get totalMissions(): number {
    return this.missions.reduce((total, mission) => total + (mission.montant || 0), 0);
  }

  get totalDevis(): number {
    return this.devis.reduce((total, devis) => total + (devis.montantTotal || 0), 0);
  }

  get budgetInfo(): any {
    if (!this.ligne?.budget) return null;

    return {
      titre: `BUDGET ${this.ligne.budget.title} ${this.ligne.budget.detail}`,
      annee: this.ligne.budget.annee?.libelle,
      type: this.ligne.budget.type,
      categorie: this.ligne.budget.categorie
    };
  }
}