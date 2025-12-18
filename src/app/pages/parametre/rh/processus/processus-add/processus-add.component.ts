import { Component, OnInit, OnDestroy, TrackByFunction } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Systeme } from '@core/models/setting/systeme';
import { Globals } from '@core/helpers/globals';
import { SystemeService } from '@core/services/setting/systeme.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ValidateurToken } from '@core/models/auth/auth';
import { Direction } from '@core/models/setting/direction';
import { DirectionService } from '@core/services/setting/direction.service';
import { Valideur } from '@core/models/setting/valideur';
import { ValideurService } from '@core/services/setting/valideur.service';

interface ValidateurOption {
  label: string;
  value: string;
  description?: string;
}

@Component({
  selector: 'app-processus-add',
  templateUrl: './processus-add.component.html',
  styleUrls: ['./processus-add.component.scss']
})
export class ProcessusAddComponent implements OnInit, OnDestroy {
  // Données principales
  systeme: Systeme;
  title: string = '';
  form: FormGroup;
  directions: Direction[] = [];
  valideurs: Valideur[] = [];
  
  // États du composant
  edit: boolean = false;
  submit: boolean = false;
  isLoading: boolean = false;
  circuitSelected: any;
  
  // Configuration
  required = Globals.required;
  maxValidateurs: number = 10;
  minValidateurs: number = 1;
  
  // Destruction du composant
  private destroy$ = new Subject<void>();

  // Options de validateurs avec descriptions
  validateurOptions: ValidateurOption[] = [
    { label: 'Directeur Général', value: 'DG', description: 'Direction générale' },
    { label: 'Directeur Général Adjoint', value: 'DGA', description: 'Direction générale adjointe' },
    { label: 'Dir. Administration Finances Comptabilité', value: 'DAFC', description: 'Direction administrative' },
    { label: 'Directeur Moyens & Communication', value: 'DMC', description: 'Direction communication' },
    { label: 'Direction des Missions Régionales', value:'DMR', description: 'Direction des Missions Régionales'},    
    { label: 'Direction des Partenariats et de la Prospective', value:'DPP', description: 'Direction des Partenariats et de la Prospective'},  
    { label: 'Contrôleur de Gestion', value: 'CONTROLLEUR', description: 'Contrôle de gestion' },
    { label: 'Moyens Généraux', value: 'MOYEN_GENERAUX', description: 'Service moyens généraux' },
    { label: 'Directeur Ressources Humaines', value: 'DRH', description: 'Direction RH' },
    { label: 'Responsable de Direction', value: 'DIRECTION', description: 'Niveau direction' },
    { label: 'Responsable de Département', value: 'DEPARTEMENT', description: 'Niveau département' },
    { label: 'Responsable de Service', value: 'SERVICE', description: 'Niveau service' },
    { label: 'Chef de Projet', value: 'CHEF_PROJET', description: 'Gestion de projet' },
    { label: 'Agent', value: 'AGENT', description: 'Niveau agent' },    
  ];
trackByIndex: TrackByFunction<AbstractControl<any,any>>;

  constructor(
    public modal: NgbActiveModal,
    private fb: FormBuilder,
    private emitter: EmitterService,
    private valideurService: ValideurService,
    private systemeService: SystemeService,
    private directionService: DirectionService
  ) {
    this.getDirection(); 
    this.getValideur();
    this.initializeComponent();
  }

  ngOnInit(): void {
    this.setupForm();
    this.editForm();
    this.setupFormWatchers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

   getDirection() {
    this.directionService.index(null).subscribe((res: any) => {
      this.directions = res;

      console.log('this.directions', this.directions);
    })
  }
  getValideur() {
    this.valideurService.index().subscribe((res: any) => {
      this.valideurs = res;

      console.log('this.valideurs', this.valideurs);
    })
  }

  /**
   * Initialisation du composant
   */
  private initializeComponent(): void {
    this.edit = this.systemeService.edit;
    this.systeme = this.systemeService.getSysteme();
    this.title = this.getTitle();
  }

  /**
   * Génère le titre de la modal
   */
  private getTitle(): string {
    if (!this.edit) {
      return 'Ajouter un processus de validation';
    }
    return `Modifier le processus "${this.systeme?.circuit?.libelle || 'Processus'}"`;
  }

  /**
   * Configuration du formulaire principal
   */
  private setupForm(): void {
    this.form = this.fb.group({
      uuid: [null],
      id: [null],
      circuit: [null, [Validators.required]],
      nb: [0, [Validators.required, Validators.min(this.minValidateurs), Validators.max(this.maxValidateurs)]],
      options: this.fb.array([]),
    });
  }

  /**
   * Configuration des watchers du formulaire
   */
  private setupFormWatchers(): void {
    // Watcher sur le nombre de validateurs
    this.f['nb'].valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(value => {
        if (value && value > 0) {
          this.updateValidatorOptions(value);
        }
      });
  }

  /**
   * Remplissage du formulaire en mode édition
   */
  private editForm(): void {
    if (!this.edit || !this.systeme) return;

    const data = { ...this.systeme };
    this.circuitSelected = data.circuit;
    
    // Patch des valeurs principales
    this.form.patchValue({
      uuid: data.uuid,
      id: data.id,
      circuit: data.circuit?.uuid,
      nb: data.options?.length || 0
    });

    // Ajout des options existantes
    this.clearOptionsArray();
    data.options?.forEach((item, index) => {
      this.addValidatorOption(item, index + 1);
    });
  }

  /**
   * Mise à jour du circuit sélectionné
   */
  setCircuitUuid(uuid: string): void {
    this.f['circuit'].setValue(uuid || null);
    // this.circuitSelected = uuid ? { uuid } : null;
  }

  /**
   * Mise à jour des options de validation selon le nombre
   */
  private updateValidatorOptions(count: number): void {
    const currentCount = this.options.length;
    
    if (count > currentCount) {
      // Ajouter des options
      for (let i = currentCount; i < count; i++) {
        this.addValidatorOption(null, i + 1);
      }
    } else if (count < currentCount) {
      // Supprimer des options
      for (let i = currentCount - 1; i >= count; i--) {
        this.options.removeAt(i);
      }
    }
  }

  /**
   * Ajout manuel d'une option de validation
   */
  addValidatorOption(existingData: any = null, niveau: number = null): void {
    const currentLevel = niveau || this.options.length + 1;
    
    if (currentLevel > this.maxValidateurs) {
      return;
    }

    const optionGroup = this.fb.group({
      uuid: [existingData?.uuid || null],
      id: [existingData?.id || null],
      niveau: [currentLevel, [Validators.required, Validators.min(1)]],
      validateur: [existingData?.validateur || null, [Validators.required]]
    });

    this.options.push(optionGroup);
    
    // Mettre à jour le nombre si ajout manuel
    if (!niveau) {
      this.f['nb'].setValue(this.options.length);
    }
  }

  /**
   * Suppression d'une option de validation
   */
  removeValidatorOption(index: number): void {
    if (this.options.length <= this.minValidateurs) {
      return;
    }

    this.options.removeAt(index);
    this.f['nb'].setValue(this.options.length);
    
    // Réorganiser les niveaux
    this.reorderLevels();
  }

  /**
   * Réorganisation des niveaux après suppression
   */
  private reorderLevels(): void {
    this.options.controls.forEach((control, index) => {
      control.get('niveau')?.setValue(index + 1);
    });
  }

  /**
   * Nettoyage du tableau des options
   */
  private clearOptionsArray(): void {
    while (this.options.length !== 0) {
      this.options.removeAt(0);
    }
  }

  /**
   * Validation personnalisée pour éviter les doublons de validateurs
   */
  private validateUniqueValidators(): boolean {
    const validators = this.options.controls.map(control => 
      control.get('validateur')?.value
    ).filter(v => v);
    
    const uniqueValidators = new Set(validators);
    return validators.length === uniqueValidators.size;
  }

  /**
   * Vérification si un validateur est déjà utilisé
   */
  isValidatorUsed(validatorSigle: string, currentIndex: number): boolean {

    if (!validatorSigle) return false;
    
    return this.options.controls.some((control, index) =>         
      index !== currentIndex && control.get('validateur')?.value === validatorSigle
    );
  }

  /**
   * Soumission du formulaire
   */
  onSubmit(): void {
    this.submit = true;

    // Validation des doublons
    if (!this.validateUniqueValidators()) {
      this.emitter.emit({
        action: 'SHOW_ERROR',
        payload: 'Chaque validateur ne peut être sélectionné qu\'une seule fois.'
      });
      return;
    }

    if (!this.form.valid) {
      this.markFormGroupTouched(this.form);
      return;
    }

    this.isLoading = true;
    const formData = this.prepareFormData();

    this.systemeService.add(formData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.handleSubmitSuccess(res),
        error: (error) => this.handleSubmitError(error),
        complete: () => this.isLoading = false
      });
  }

  /**
   * Préparation des données du formulaire
   */
  private prepareFormData(): any {
    const formValue = this.form.value;
    
    // Trier les options par niveau
    if (formValue.options) {
      formValue.options.sort((a: any, b: any) => a.niveau - b.niveau);
    }

    return formValue;
  }

  /**
   * Gestion du succès de soumission
   */
  private handleSubmitSuccess(res: any): void {
    if (res.status === 'success') {
      this.modal.close('new');
      
      const action = this.form.value.uuid ? 'PROCESSUS_UPDATED' : 'PROCESSUS_ADD';
      this.emitter.emit({
        action,
        payload: res.data.systeme
      });

      // Gestion du token validateur
      if (res.data.token) {
        const validateurToken = res.data.token as ValidateurToken;
        localStorage.setItem('sgd_validateur_token', JSON.stringify(validateurToken));
      }
    }
  }

  /**
   * Gestion des erreurs de soumission
   */
  private handleSubmitError(error: any): void {
    console.error('Erreur lors de la sauvegarde:', error);
    this.emitter.emit({
      action: 'SHOW_ERROR',
      payload: 'Une erreur est survenue lors de la sauvegarde.'
    });
  }

  /**
   * Marquer tous les champs comme touchés pour l'affichage des erreurs
   */
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(arrayControl => {
          if (arrayControl instanceof FormGroup) {
            this.markFormGroupTouched(arrayControl);
          }
        });
      }
    });
  }

  /**
   * Réinitialisation du formulaire
   */
  resetForm(): void {
    this.form.reset();
    this.submit = false;
    this.clearOptionsArray();
    this.circuitSelected = null;
  }

  /**
   * Fermeture de la modal
   */
  onClose(): void {
    this.modal.close('close');
  }

  /**
   * Obtenir le label d'un validateur
   */
  getValidatorLabel(value: string): string {
    const validator = this.validateurOptions.find(v => v.value === value);
    return validator?.label || value;
  }

  /**
   * Vérifier si le niveau peut être supprimé
   */
  canRemoveLevel(index: number): boolean {
    return this.options.length > this.minValidateurs;
  }

  /**
   * Vérifier si on peut ajouter un niveau
   */
  canAddLevel(): boolean {
    return this.options.length < this.maxValidateurs;
  }

  // Getters
  get f(): { [key: string]: AbstractControl } { 
    return this.form.controls; 
  }
  
  get options(): FormArray { 
    return this.form.get('options') as FormArray; 
  }

  get isFormValid(): boolean {
    return this.form.valid && this.validateUniqueValidators();
  }
}