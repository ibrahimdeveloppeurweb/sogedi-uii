import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';

// Services et modèles (imports existants)
import { Demande } from '@core/models/rh/demande';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { Globals } from '@core/helpers/globals';
import { Ligne } from '@core/models/budget/ligne';
import { BudgetService } from '@core/services/budget/budget.service';
import { FilterService } from '@core/services/other/filter.service';
import { MissionService } from '@core/services/rh/mission.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
import { Mission } from '@core/models/rh/mission';

@Component({
  selector: 'app-mission-validation',
  templateUrl: './mission-validation.component.html',
  styleUrls: ['./mission-validation.component.scss']
})
export class MissionValidationComponent implements OnInit {
  // Propriétés principales
  form: FormGroup;
  mission: Mission = {} as Mission; // Initialisation pour éviter les erreurs undefined
  
  // États du composant
  isEditMode = false;
  isLoading = false;
  isSubmitting = false;
  
  // Configuration selon le niveau
  niveau: string = '';
  readonly title: string;
  readonly required = Globals.required;
  
  // Options de sélection
  readonly typeTresorerie = [
    { label: 'Banque', value: 'BANQUE' },
    { label: 'Caisse', value: 'CAISSE' }
  ];
  
  readonly modePaiement = [
    { label: 'Chèque', value: 'CHEQUE' },
    { label: 'Espèce', value: 'ESPECE' },
    { label: 'Virement', value: 'VIREMENT' }
  ];

  // Données dynamiques
  lignes: any[] = [];
  tresoreries: Tresorerie[] = [];
  
  // Sélections actuelles
  budgetSelected: any = null;
  ligneSelected: any = null;
  ligneCarburantSelected: any = null;
  tresorerieSelected: any = null;

  constructor(
    private router: Router,
    private modal: NgbActiveModal,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private budgetService: BudgetService,
    private filterService: FilterService,
    private missionService: MissionService,
    private demandeService: DemandeService,
    private tresorerieService: TresorerieService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.isEditMode = this.missionService.edit;
    this.title = this.isEditMode ? 'Modification de mission' : 'Validation de mission';
    
    // Initialiser le formulaire AVANT ngOnInit
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadMissionData();
  }

  // Initialisation du formulaire - AMÉLIORÉE
  private initializeForm(): void {
    // Créer TOUS les champs dès le début pour éviter les erreurs undefined
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      budget: [null],
      ligne: [null],
      ligneCarburant: [null],
      
      // Champs budgétaires - Prime
      solde: [0],
      dotattionBudgetaire: [0],
      dotattionBudgetaireA: [0],
      engagementsAn: [0],
      engagementsAc: [0],
      engagementsCu: [0],
      budgetDispo: [0],
      
      // Champs budgétaires - Carburant
      soldeCarburant: [0],
      dotattionBudgetaireCarburant: [0],
      dotattionBudgetaireACarburant: [0],
      engagementsAnCarburant: [0],
      engagementsAcCarburant: [0],
      engagementsCuCarburant: [0],
      budgetDispoCarburant: [0],
      
      // Champs DAFC/DG - toujours inclus mais avec validators conditionnels
      type: ['CAISSE'],
      status: ['LIGNE'],
      mode: ['ESPECE'],
      tresorerie: [null],
      date: [null]
    });
  }

  // Méthode pour mettre à jour les validators selon le niveau
  private updateValidators(): void {
    const budgetControl = this.form.get('budget');
    const ligneControl = this.form.get('ligne');
    const tresorerieControl = this.form.get('tresorerie');
    const dateControl = this.form.get('date');

    // Supprimer les anciens validators
    budgetControl?.clearValidators();
    ligneControl?.clearValidators();
    tresorerieControl?.clearValidators();
    dateControl?.clearValidators();

    // Ajouter les validators selon le niveau
    if (this.isDafcOrDg()) {
      budgetControl?.setValidators([Validators.required]);
      ligneControl?.setValidators([Validators.required]);
      tresorerieControl?.setValidators([Validators.required]);
      dateControl?.setValidators([Validators.required]);
    }

    // Mettre à jour la validation
    budgetControl?.updateValueAndValidity();
    ligneControl?.updateValueAndValidity();
    tresorerieControl?.updateValueAndValidity();
    dateControl?.updateValueAndValidity();
  }

  // Chargement des données de la mission
  private async loadMissionData(): Promise<void> {
    try {
      this.isLoading = true;
      const uuid = this.missionService.uuid;      
      const response = await this.missionService.show(uuid).toPromise();
      console.log('response', response);

      if (response) {
        this.mission = response;
        this.isEditMode = !!response.ligne;
        this.niveau = response?.etatCourant?.libelle || '';
        
        console.log('mission', this.mission);
        console.log('isEditMode', this.isEditMode);
        console.log('niveau', this.niveau);
        
        // Mettre à jour les validators après avoir défini le niveau
        this.updateValidators();
        
        // Pré-remplir le formulaire avec les données existantes
        this.populateForm();
        
        // Charger les lignes budgétaires si un budget existe
        if (response.ligne?.['budget']) {
          await this.loadExistingBudgetLines(response.ligne['budget'], response.ligne);
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement de la mission:', error);
      this.showError('Erreur lors du chargement des données');
    } finally {
      this.isLoading = false;
    }
  }

  // Pré-remplissage du formulaire
  private populateForm(): void {
    // S'assurer que mission.demande existe
    if (this.mission?.uuid) {
      this.form.patchValue({
        uuid: this.mission.uuid
      });
    }

    if (this.isEditMode && this.mission.ligne) {
      const ligneData: any = this.mission.ligne;
      
      // Budget et ligne principale
      this.budgetSelected = ligneData.budget;
      this.ligneSelected = ligneData.ligne;
      
      // Ligne carburant si elle existe
      if (this.mission.ligneCarburant) {
        this.ligneCarburantSelected = this.mission.ligneCarburant.ligne;
      }
      
      // Trésorerie si elle existe
      if (ligneData.tresorerie) {
        this.tresorerieSelected = ligneData.tresorerie;
      }
      
      // Patcher les valeurs du formulaire
      this.form.patchValue({
        ...ligneData,
        budget: ligneData.budget?.uuid,
        ligne: ligneData.ligne?.uuid,
        ligneCarburant: this.mission.ligneCarburant?.ligne?.uuid,
        tresorerie: ligneData.tresorerie?.uuid
      });
    }
  }

  // Chargement des lignes budgétaires existantes
  private async loadExistingBudgetLines(budget: any, currentLigne: any): Promise<void> {
    try {
      const searchParams = {
        budget: budget.id,
        type: "LIGNE_BUDGET",
        ordre: "ASC"
      };

      const response = await this.filterService.search(searchParams, 'budget', null).toPromise();
      
      if (response?.data) {
        this.lignes = response.data;
        
        // Sélectionner la ligne principale actuelle
        this.ligneSelected = this.lignes.find(ligne => 
          ligne.uuidLigne === currentLigne.uuid
        );
        
        if (this.ligneSelected) {
          this.updateBudgetCalculations(this.ligneSelected, 'prime');
        }
        
        console.log('lignes', this.lignes);

        // Sélectionner la ligne carburant si elle existe
        if (this.mission.ligneCarburant) {
          this.ligneCarburantSelected = this.lignes.find(ligne => 
            ligne.uuidLigne === this.mission.ligneCarburant.ligne.uuid
          );
          
          if (this.ligneCarburantSelected) {
            this.updateBudgetCalculations(this.ligneCarburantSelected, 'carburant');
          }
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement des lignes budgétaires:', error);
    }
  }

  // Gestionnaires d'événements
  onBudgetChange(budgetUuid: string): void {
    if (!budgetUuid) {
      this.resetBudgetSelection();
      return;
    }

    this.budgetService.show(budgetUuid).subscribe({
      next: (response) => {
        if (response?.data) {
          this.budgetSelected = response.data;
          this.form.patchValue({ budget: budgetUuid });
          this.loadBudgetLines(response.data.id);
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement du budget:', error);
        this.showError('Erreur lors du chargement du budget');
      }
    });
  }

  onLigneChange(ligne: any): void {
    this.ligneSelected = ligne;
    this.f['ligne'].setValue(ligne)
    if (ligne) {
      this.updateBudgetCalculations(ligne, 'prime');
    }
  }

  onLigneCarburantChange(ligne: any): void {
    this.ligneCarburantSelected = ligne;
    this.f['ligneCarburant'].setValue(ligne)
    if (ligne) {
      this.updateBudgetCalculations(ligne, 'carburant');
    }
  }

  onTresorerieChange(uuid: string): void {
    this.form.patchValue({ tresorerie: uuid });
  }

  // Chargement des lignes budgétaires
  private loadBudgetLines(budgetId: number): void {
    const searchParams = {
      budget: budgetId,
      type: "TOUT",
      ordre: "ASC"
    };

    this.filterService.search(searchParams, 'budget', null).subscribe({
      next: (response) => {
        if (response?.data) {
          this.lignes = response.data;
          
          // Sélection automatique des lignes par défaut
          this.autoSelectDefaultLines();
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des lignes:', error);
        this.showError('Erreur lors du chargement des lignes budgétaires');
      }
    });
  }

  // Sélection automatique des lignes par défaut
  private autoSelectDefaultLines(): void {
    const transportLine = this.lignes.find(ligne => ligne.compte === 6384);
    const carburantLine = this.lignes.find(ligne => ligne.compte === 6053);

    if (transportLine) {
      this.onLigneChange(transportLine);
      this.form.patchValue({ ligne: transportLine });
    }

    if (carburantLine && this.mission?.note?.montantCarburation > 0) {
      this.onLigneCarburantChange(carburantLine);
      this.form.patchValue({ ligneCarburant: carburantLine });
    }
  }

  // Mise à jour des calculs budgétaires
  private updateBudgetCalculations(ligne: any, type: 'prime' | 'carburant'): void {
    const montant = type === 'prime' 
      ? this.mission?.note?.montantPrime || 0
      : this.mission?.note?.montantCarburation || 0;

    const prefix = type === 'carburant' ? 'Carburant' : '';
    const engagementsCumules = (ligne.engagementsAn || 0) + montant;
    const budgetDisponible = (ligne.dotationBudgetaire || 0) - engagementsCumules;

    const updates = {
      [`solde${prefix}`]: ligne.disponibleBudget || 0,
      [`dotattionBudgetaire${prefix}`]: ligne.dotationBudgetaire || 0,
      [`dotattionBudgetaireA${prefix}`]: ligne.dotationBudgetaire || 0,
      [`engagementsAn${prefix}`]: ligne.engagementsAn || 0,
      [`engagementsAc${prefix}`]: montant,
      [`engagementsCu${prefix}`]: engagementsCumules,
      [`budgetDispo${prefix}`]: budgetDisponible
    };

    this.form.patchValue(updates);
  }

  // Validation et soumission
  async onValidate(): Promise<void> {
    if (!this.form.valid) {
      this.markFormGroupTouched();
      console.log('Erreurs de validation:', this.getFormValidationErrors());
      return;
    }

    try {
      this.isSubmitting = true;
      
      const response = await this.missionService.validate_demande(this.form.value).toPromise();
      
      if (response?.status === 'success') {
        await this.showSuccess('La validation a été effectuée avec succès !');
        this.modal.close(response.data);
        this.document.location.reload();
      }
    } catch (error) {
      console.error('Erreur lors de la validation:', error);
      this.showError('Erreur lors de la validation');
    } finally {
      this.isSubmitting = false;
    }
  }

  // Méthode pour débugger les erreurs de validation
  private getFormValidationErrors(): any {
    const formErrors: any = {};
    Object.keys(this.form.controls).forEach(key => {
      const controlErrors = this.form.get(key)?.errors;
      if (controlErrors) {
        formErrors[key] = controlErrors;
      }
    });
    return formErrors;
  }

  // Méthodes utilitaires
  private resetBudgetSelection(): void {
    this.budgetSelected = null;
    this.lignes = [];
    this.ligneSelected = null;
    this.ligneCarburantSelected = null;
    
    this.form.patchValue({
      budget: null,
      ligne: null,
      ligneCarburant: null
    });
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      this.form.get(key)?.markAsTouched();
    });
  }

  public isDafcOrDg(): boolean {
    return this.niveau === 'DG' || this.niveau === 'DAFC';
  }

  // Méthodes de navigation et fermeture
  showMissionDetails(): void {
    this.modalService.dismissAll();
    this.router.navigate(['/admin/rh/mission/show/' + this.mission?.uuid]);
  }

  onClose(): void {
    this.form.reset();
    this.modal.close('ferme');
  }

  onReset(): void {
    this.form.reset();
    this.resetBudgetSelection();
    // Remettre les valeurs par défaut
    this.form.patchValue({
      type: 'CAISSE',
      mode: 'ESPECE'
    });
  }

  // Méthodes d'affichage des messages
  private async showSuccess(message: string): Promise<any> {
    return Swal.fire('', message, 'success');
  }

  private showError(message: string): void {
    Swal.fire('Erreur', message, 'error');
  }

  // Méthodes utilitaires pour les contrôles de formulaire
  getControl(name: string) {
    return this.form.get(name);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors?.['required']) {
      return this.required.novide;
    }
    return '';
  }

  // Getters
  get f() { 
    return this.form.controls; 
  }

  get hasCarburantAmount(): boolean {
    return (this.mission?.note?.montantCarburation || 0) > 0;
  }

  get canValidate(): boolean {
    return this.form.valid && !this.isSubmitting;
  }
}