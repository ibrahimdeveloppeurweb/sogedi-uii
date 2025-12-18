import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Globals } from '@core/helpers/globals';
import { PlanningBudget } from '@core/models/budget/planning-budget';
import { Departement } from '@core/models/setting/departement';
import { BudgetService } from '@core/services/budget/budget.service';
import { PlanningBudgetService } from '@core/services/budget/planning-budget.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-planning-add',
  templateUrl: './planning-add.component.html',
  styleUrl: './planning-add.component.scss'
})
export class PlanningAddComponent implements OnInit {
  title: string = '';
  departement: any;
  budget: any = null; // Changé de [] à null
  planning: PlanningBudget;
  departements: Departement[] = [];
  form!: FormGroup; // Utilisation du definite assignment assertion
  uniteSelected: any;
  budgetSelected: any;
  anneeSelected: any;
  directionSelected: any;
  isHidden: boolean = true;
  edit: boolean = false;
  isLoadingHouse = false;
  isLoadingRental = false;
  submit: boolean = false;
  required = Globals.required;
  typeRow = [{label: 'Budget', value: 'BUDGET'}];
  userSession = Globals.user;
  disabledDates: any[] = [];
  currentDate = new Date();

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private budgetService: BudgetService,
    private localeService: BsLocaleService,
    private uploadService: FolderUploadService,
    private planningBudgetService: PlanningBudgetService,
    private departementService: DepartementService
  ) {
    this.localeService.use('fr');
    this.edit = this.planningBudgetService.edit;
    this.planning = this.planningBudgetService.getPlanningBudget();   
    this.title = (!this.edit) ? 'Créer un planning de budget pour ma direction / département' : 'Modifier le planning de budget';
    this.initializeForm();
  }

  ngOnInit(): void {
    this.disabledDates = DateHelperService.onGetJoursFeries(this.currentDate.getFullYear());
  }

  /**
   * Initialisation correcte du formulaire
   */
  private initializeForm(): void {
    this.form = this.formBuild.group({
      uuid: new FormControl(null),
      id: new FormControl(null),
      direction: new FormControl(null),
      departement: new FormControl(null),
      unite: new FormControl(null),
      budget: new FormControl(null, [Validators.required]), // Ajout de la validation required
      fin: new FormControl(null, [Validators.required]),
      debut: new FormControl(null, [Validators.required]),
      type: new FormControl('BUDGET', [Validators.required]),
      structure: new FormControl('DIRECTION', [Validators.required]),
    });

    // Ajouter les validateurs conditionnels après l'initialisation
    this.setupConditionalValidators();
  }

  /**
   * Configuration des validateurs conditionnels
   */
  private setupConditionalValidators(): void {
    // Surveiller les changements de structure pour ajouter/supprimer les validateurs
    this.form.get('structure')?.valueChanges.subscribe(value => {
      this.updateValidators(value);
    });

    // Appeler une première fois pour la valeur initiale
    this.updateValidators(this.form.get('structure')?.value);
  }

  /**
   * Mise à jour des validateurs selon la structure
   */
  private updateValidators(structure: string): void {
    const directionControl = this.form.get('direction');
    const departementControl = this.form.get('departement');
    const uniteControl = this.form.get('unite');

    // Reset des validateurs
    directionControl?.clearValidators();
    departementControl?.clearValidators();
    uniteControl?.clearValidators();

    // Ajout des validateurs selon la structure
    switch (structure) {
      case 'DIRECTION':
        directionControl?.setValidators([Validators.required]);
        break;
      case 'DEPARTEMENT':
        directionControl?.setValidators([Validators.required]);
        departementControl?.setValidators([Validators.required]);
        break;
      case 'UNITE_COORDINATION':
      case 'CONSEIL':
        uniteControl?.setValidators([Validators.required]);
        break;
    }

    // Mettre à jour la validité
    directionControl?.updateValueAndValidity();
    departementControl?.updateValueAndValidity();
    uniteControl?.updateValueAndValidity();

    this.onChangeIshHidden();
  }

  onChangeStructure(): void {
    // Cette méthode n'est plus nécessaire car la logique est dans setupConditionalValidators
    this.onChangeIshHidden();
  }

  setUniteUuid(uuid: string | null): void {
    const uniteControl = this.form.get('unite');
    if (uniteControl) {
      uniteControl.setValue(uuid);
    }
    this.onChangeIshHidden();
  }

  setBudgetUuid(uuid: string | null): void {
    const budgetControl = this.form.get('budget');
    if (budgetControl) {
      budgetControl.setValue(uuid);
    }

    if (uuid) {
      this.budgetService.show(uuid).subscribe((res) => {
        if (res && res.data) {
          this.budget = res.data;
          console.log('budget', this.budget);
          
          // Révalider les dates après avoir chargé le budget
          this.onChangeDate();
        }
      });
    } else {
      this.budget = null;
    }
    this.onChangeIshHidden();
  }

  setDirectionUuid(uuid: string | null): void {
    const directionControl = this.form.get('direction');
    if (directionControl) {
      directionControl.setValue(uuid);
    }

    if (uuid) {
      const structureValue = this.form.get('structure')?.value;
      if (structureValue === 'DEPARTEMENT') {
        this.onLoadDepartement(uuid);
      }
    } else {
      this.departements = [];
      const departementControl = this.form.get('departement');
      if (departementControl) {
        departementControl.setValue(null);
      }
    }
    this.onChangeIshHidden();
  }

  onLoadDepartement(uuid: string): void {
    this.departementService.index(null, uuid).subscribe((res: any) => {
      if (res) {
        this.departements = res;
      }
    });
  }

  selectDepartement(value: string): void {
    const departementControl = this.form.get('departement');
    if (!departementControl) return;

    departementControl.setValue(null);

    if (!this.edit) {
      const found = this.departements.find(item => item.uuid === value);
      if (found) {
        departementControl.setValue(found.uuid);
      }
    } else {
      departementControl.setValue(value);
    }
    this.onChangeIshHidden();
  }

  onSubmit(): void {
    this.submit = true;
    console.log('this.form.valid', this.form.valid);
    console.log('form errors:', this.getFormErrors());

    if (this.form.valid) {
      const formValue = this.form.value;
      const data = this.uploadService.onSaveFormData(formValue);
      
      this.planningBudgetService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.emitter.emit({action: 'PLANNING_BUDGET', payload: res.data});
          }
        },
        error => {
          console.error('Erreur lors de la soumission:', error);
        }
      );
    } else {
      console.log('Formulaire invalide');
    }
  }

  onChangeIshHidden(): void {
    const structureValue = this.form.get('structure')?.value;
    
    switch (structureValue) {
      case 'DIRECTION':
        this.isHidden = !(this.form.valid && this.form.get('direction')?.value);
        break;
      case 'DEPARTEMENT':
        this.isHidden = !(this.form.valid && this.form.get('departement')?.value);
        break;
      case 'UNITE_COORDINATION':
      case 'CONSEIL':
        this.isHidden = !(this.form.valid && this.form.get('unite')?.value);
        break;
      default:
        this.isHidden = true;
    }
  }

  /**
   * Validation des dates - les dates doivent être comprises dans l'intervalle budget.debutP et budget.finP
   */
  onChangeDate(): void {
    // Vérifier que le budget est chargé avant de valider
    if (!this.budget || !this.budget.debutP || !this.budget.finP) {
      this.onChangeIshHidden();
      return;
    }

    const debutControl = this.form.get('debut');
    const finControl = this.form.get('fin');
    
    if (!debutControl || !finControl) return;

    const debutValue = debutControl.value;
    const finValue = finControl.value;

    // Si aucune date n'est saisie, pas de validation
    if (!debutValue && !finValue) {
      this.onChangeIshHidden();
      return;
    }

    // 1. Vérifier que la date de début est comprise dans l'intervalle du budget
    if (debutValue) {
      // Vérifier si debut >= budget.debutP (doit être true)
      const debutApresDebutBudget = DateHelperService.compareNgbDateStruct(this.budget.debutP, debutValue);
      if (!debutApresDebutBudget) {
        Swal.fire(
          'Attention !',
          'La date de début doit être comprise entre le ' + 
          this.formatDate(this.budget.debutP) + ' et le ' + this.formatDate(this.budget.finP),
          'warning'
        );
        debutControl.reset();
        this.onChangeIshHidden();
        return;
      }

      // Vérifier si debut <= budget.finP (doit être true)
      const debutAvantFinBudget = DateHelperService.compareNgbDateStruct(debutValue, this.budget.finP);
      if (!debutAvantFinBudget) {
        Swal.fire(
          'Attention !',
          'La date de début doit être comprise entre le ' + 
          this.formatDate(this.budget.debutP) + ' et le ' + this.formatDate(this.budget.finP),
          'warning'
        );
        debutControl.reset();
        this.onChangeIshHidden();
        return;
      }
    }

    // 2. Vérifier que la date de fin est comprise dans l'intervalle du budget
    if (finValue) {
      // Vérifier si fin >= budget.debutP (doit être true)
      const finApresDebutBudget = DateHelperService.compareNgbDateStruct(this.budget.debutP, finValue);
      if (!finApresDebutBudget) {
        Swal.fire(
          'Attention !',
          'La date de fin doit être comprise entre le ' + 
          this.formatDate(this.budget.debutP) + ' et le ' + this.formatDate(this.budget.finP),
          'warning'
        );
        finControl.reset();
        this.onChangeIshHidden();
        return;
      }

      // Vérifier si fin <= budget.finP (doit être true)
      const finAvantFinBudget = DateHelperService.compareNgbDateStruct(finValue, this.budget.finP);
      if (!finAvantFinBudget) {
        Swal.fire(
          'Attention !',
          'La date de fin doit être comprise entre le ' + 
          this.formatDate(this.budget.debutP) + ' et le ' + this.formatDate(this.budget.finP),
          'warning'
        );
        finControl.reset();
        this.onChangeIshHidden();
        return;
      }
    }

    // 3. Vérifier que la date de début n'est pas postérieure à la date de fin
    if (debutValue && finValue) {
      // Vérifier si debut <= fin (doit être true)
      const debutAvantFin = DateHelperService.compareNgbDateStruct(debutValue, finValue);
      if (!debutAvantFin) {
        Swal.fire(
          'Attention !',
          'La date de début ne peut pas être postérieure à la date de fin !',
          'warning'
        );
        finControl.reset();
        this.onChangeIshHidden();
        return;
      }
    }

    this.onChangeIshHidden();
  }

  /**
   * Formate une date pour l'affichage dans les messages
   */
  private formatDate(date: any): string {
    if (!date) return '';
    
    // Si c'est une date string au format YYYY-MM-DD
    if (typeof date === 'string') {
      const d = new Date(date);
      return d.toLocaleDateString('fr-FR');
    }
    
    // Si c'est déjà un objet Date
    if (date instanceof Date) {
      return date.toLocaleDateString('fr-FR');
    }
    
    // Si c'est un objet NgbDate ou similaire
    if (date.year && date.month && date.day) {
      return `${date.day.toString().padStart(2, '0')}/${date.month.toString().padStart(2, '0')}/${date.year}`;
    }
    
    return date.toString();
  }

  /**
   * Méthode pour déboguer les erreurs du formulaire
   */
  private getFormErrors(): any {
    const errors: any = {};
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      if (control && !control.valid && control.errors) {
        errors[key] = control.errors;
      }
    });
    return errors;
  }

  onClose(): void {
    this.form.reset();
    // Remettre les valeurs par défaut après reset
    this.form.patchValue({
      type: 'BUDGET',
      structure: 'DIRECTION'
    });
    this.modal.close('ferme');
  }

  onReset(): void {
    this.form.reset();
    // Remettre les valeurs par défaut après reset
    this.form.patchValue({
      type: 'BUDGET',
      structure: 'DIRECTION'
    });
    this.budget = null;
    this.departements = [];
    this.onChangeIshHidden();
  }

  get f() { 
    return this.form.controls; 
  }

  onCheck(): void {
    console.log('Form controls:', this.form.controls);
    console.log('Form valid:', this.form.valid);
    console.log('Form errors:', this.getFormErrors());
  }
}