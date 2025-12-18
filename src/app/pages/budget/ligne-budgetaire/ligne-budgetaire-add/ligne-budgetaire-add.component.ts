import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, FormArray, Validators } from "@angular/forms";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { AgentService } from "@core/services/rh/agent.service";
import { EmitterService } from "@core/services/extra/emitter.service";
import { FolderUploadService } from "@core/services/other/folder-upload.service";
import { PlanningBudgetService } from "@core/services/budget/planning-budget.service";
import { BudgetService } from "@core/services/budget/budget.service";
import { environment } from "@env/environment";
import { Globals } from "@core/helpers/globals";

interface BudgetOption {
  uuid: string;
  libelleLigne: string;
  info: {
    type: string;
    budgetP: number;
    budgetV: number;
  };
}

interface GroupTotal {
  totalP: number;
  totalV: number;
}

@Component({
  selector: 'app-ligne-budgetaire-add',
  templateUrl: './ligne-budgetaire-add.component.html',
  styleUrls: ['./ligne-budgetaire-add.component.scss']
})
export class LigneBudgetaireAddComponent implements OnInit {
  readonly publicUrl = environment.publicUrl;
  readonly required = Globals.required;
  readonly currentDate = new Date();

  form: FormGroup;
  title: string;
  budget: any;
  edit: boolean;
  submit: boolean = false;
  
  // Données calculées
  budgetTotalV: number = 0;
  budgetTotalP: number = 0;
  groupedOptions: { [key: string]: BudgetOption[] } = {};
  groupTotals: { [key: string]: GroupTotal } = {};

  constructor(
    public modal: NgbActiveModal,
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private budgetService: BudgetService,
    private planningBudgetService: PlanningBudgetService,
    private uploadService: FolderUploadService
  ) {
    this.initializeComponent();
  }

  ngOnInit(): void {}

  private initializeComponent(): void {
    this.budget = this.budgetService.getBudget();
    this.edit = this.planningBudgetService.edit;
    this.title = this.edit ? "Modifier un budget prévisionnel" : "Transformer en exercice budgétaire";
    
    this.buildForm();
    this.loadBudgetData();
  }

  private buildForm(): void {
    this.form = this.formBuilder.group({
      uuid: [this.budget.uuid],
      id: [null],
      motif: ['BUDGET_VALIDE'],
      date: [null, [Validators.required]],
      options: this.formBuilder.array([])
    });
  }

  private loadBudgetData(): void {
    this.resetGroupData();
    
    this.budget.optionBudgets?.forEach((item: BudgetOption) => {
      this.addOptionToGroup(item);
      this.addOptionToForm(item);
    });
    
    this.buildIndexMapping(); // Construire le mapping d'index
    this.calculateTotals();
  }

  private resetGroupData(): void {
    this.groupedOptions = {};
    this.groupTotals = {};
  }

  private addOptionToGroup(item: BudgetOption): void {
    const type = item.info.type;
    
    if (!this.groupedOptions[type]) {
      this.groupedOptions[type] = [];
      this.groupTotals[type] = { totalP: 0, totalV: 0 };
    }
    
    this.groupedOptions[type].push(item);
    this.groupTotals[type].totalP += item.info.budgetP || 0;
    this.groupTotals[type].totalV += item.info.budgetV || 0;
  }

  private addOptionToForm(item: BudgetOption): void {
    const optionGroup = this.formBuilder.group({
      uuid: [item.uuid],
      budget: [this.budget.uuid],
      libelle: [item.libelleLigne],
      budgetP: [item.info?.budgetP || 0],
      budgetV: [item.info?.budgetV || 0, [Validators.min(0)]]
    });

    this.options.push(optionGroup);
  }

  onSubmit(): void {
    this.submit = true;
    
    if (!this.form.valid) {
      this.markFormGroupTouched(this.form);
      return;
    }

    const formData = this.uploadService.onSaveFormData(this.form.value, null, null);
    
    this.budgetService.add(formData).subscribe({
      next: (res) => {
        if (res.status === "success") {
          this.emitter.emit({ action: "BUDGET_ADD", payload: res });
          this.modal.close("new");
        }
        this.emitter.stopLoading();
      },
      error: (error) => {
        console.error('Erreur lors de l\'enregistrement:', error);
        this.emitter.stopLoading();
      }
    });
  }

  onClose(): void {
    this.form.reset();
    this.modal.close("ferme");
  }

  onChangeMontant(): void {
    this.calculateTotals();
  }

  private calculateTotals(): void {
    this.resetTotals();
    
    this.options.controls.forEach((control, index) => {
      const budgetP = control.value.budgetP || 0;
      const budgetV = control.value.budgetV || 0;
      
      this.budgetTotalP += budgetP;
      this.budgetTotalV += budgetV;
      
      this.updateGroupTotals(index, budgetP, budgetV);
    });
  }

  private resetTotals(): void {
    this.budgetTotalP = 0;
    this.budgetTotalV = 0;
    
    Object.keys(this.groupTotals).forEach(type => {
      this.groupTotals[type].totalP = 0;
      this.groupTotals[type].totalV = 0;
    });
  }

  private updateGroupTotals(index: number, budgetP: number, budgetV: number): void {
    const type = this.budget.optionBudgets[index]?.info?.type;
    
    if (type && this.groupTotals[type]) {
      this.groupTotals[type].totalP += budgetP;
      this.groupTotals[type].totalV += budgetV;
    }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Getters pour le template
  get f() {
    return this.form.controls;
  }

  get options(): FormArray {
    return this.form.get('options') as FormArray;
  }

  getGroupedOptionsKeys(): string[] {
    return Object.keys(this.groupedOptions);
  }

  getOptionFormGroup(index: number): FormGroup {
    return this.options.at(index) as FormGroup;
  }

  // Méthodes utilitaires pour le template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched || this.submit));
  }

  getFieldError(fieldName: string, errorType: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.errors && field.errors[errorType]);
  }

  // Fonctions pour le tracking et l'indexation
  trackByType(index: number, type: string): string {
    return type;
  }

  trackByItem(index: number, item: BudgetOption): string {
    return item.uuid;
  }

  getFormGroupIndex(type: string, itemIndex: number): number {
    let globalIndex = 0;
    
    // Parcourir tous les types dans l'ordre jusqu'au type recherché
    for (const groupType of this.getGroupedOptionsKeys()) {
      if (groupType === type) {
        return globalIndex + itemIndex;
      }
      globalIndex += this.groupedOptions[groupType].length;
    }
    
    return globalIndex;
  }

  // Méthode alternative plus simple pour l'indexation
  private buildIndexMapping(): void {
    this.indexMapping = {};
    let globalIndex = 0;
    
    for (const type of this.getGroupedOptionsKeys()) {
      this.indexMapping[type] = globalIndex;
      globalIndex += this.groupedOptions[type].length;
    }
  }

  private indexMapping: { [key: string]: number } = {};
}