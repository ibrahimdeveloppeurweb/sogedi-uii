import { Component, OnInit, OnDestroy } from "@angular/core";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl
} from "@angular/forms";
import { Subject, takeUntil } from "rxjs";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { Globals } from "@core/helpers/globals";
import { Type } from "@core/models/budget/type";
import { Budget } from "@core/models/budget/budget";
import { EmitterService } from "@core/services/extra/emitter.service";
import { TypeService } from "@core/services/budget/type.service";
import { BudgetService } from "@core/services/budget/budget.service";
import { ClasseService } from "@core/services/comptabilite/classe.service";
import { SousCompteService } from "@core/services/comptabilite/sous-compte.service";
import { FolderUploadService } from "@core/services/other/folder-upload.service";

// Interfaces améliorées avec des types plus stricts
interface DataItem {
  numero: number;
  libClasse: string;
  libCompte: string;
  description: string;
  libSousCompte: string;
  libCompteAuxi: string;
}

interface CompteData {
  libClasse: string;
  uuid: string;
  libCompte: string;
  libSousCompte: string;
  libComptAuxilaire: string;
  description: string;
  numero: number;
  numeroSous: number;
  sousCompte: number;
  compteAuxilaire: number;
}

interface CompteAuxiliaire {
  uuid: string;
  libComptAuxilaire: string;
  numeroSous: number;
  description: string;
}

interface SousCompte {
  libelle: string;
  description: string;
  uuid: string;
  comptesAuxiliaires: CompteAuxiliaire[];
}

interface Compte {
  compte: string;
  uuid: string;
  numero: number;
  sousComptes: SousCompte[];
}

interface GroupedData {
  classe: string;
  uuid: string;
  comptes: Compte[];
}

interface BudgetType {
  label: string;
  value: string;
}

@Component({
  selector: "app-type-add",
  templateUrl: "./type-add.component.html",
  styleUrls: ["./type-add.component.scss"]
})
export class TypeAddComponent implements OnInit, OnDestroy {
  // Propriétés publiques
  readonly title: string;
  readonly required = Globals.required;
  readonly types: BudgetType[] = [
    { label: "CHARGE", value: "CHARGES" },
    { label: "PRODUIT", value: "PRODUITS" },
    { label: "IMMOBILISATIONS", value: "IMMOBILISATIONS" }
  ];

  // Formulaires
  form: FormGroup;
  classeForm: FormGroup;
  
  // États
  edit: boolean = false;
  submit: boolean = false;
  deletedRow: boolean = false;
  graphVisible: boolean = false;
  isTextAreaEnabled: boolean = true;
  
  // Données
  classeAuxilaires: any[] = [];
  sousComptes: any[] = [];
  listOptionBudgets: GroupedData[] = [];
  listOptionBudgetsNormal: any[] = [];
  
  // Sélections actuelles
  typeSousclasse: any = null;
  typeDescription: string = '';
  typeSousCompte: any = null;
  classeSelected: any = null;
  compteSelected: any = null;
  factureSelected: any = null;
  
  // Interface utilisateur
  graphVisibleIndex: number | null = null;
  graphVisibleLib: string | null = null;
  editedDescription: string = '';
  
  // Modèles
  type: Type;
  budget: Budget;
  
  // Gestion des suppressions
  private readonly deletedItems: Set<string> = new Set();
  private readonly destroy$ = new Subject<void>();

  constructor(
    public modal: NgbActiveModal,
    private readonly formBuilder: FormBuilder,
    private readonly emitter: EmitterService,
    private readonly typeService: TypeService,
    private readonly budgetService: BudgetService,
    private readonly classeService: ClasseService,
    private readonly sousCompteService: SousCompteService,
    private readonly uploadService: FolderUploadService
  ) {
    this.edit = this.typeService.edit;
    this.budget = this.budgetService.getBudget();
    this.type = this.typeService.getType();
    
    this.title = this.generateTitle();
    this.initializeForms();
    this.loadInitialData();
  }

  ngOnInit(): void {
    this.loadSousComptes();
    if (this.edit) {
      this.populateEditForm();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Méthodes privées d'initialisation
  private generateTitle(): string {
    if (this.budget) {
      return `Ajouter des lignes au budget ${this.budget.libelle} ${this.budget.detail}`;
    }
    
    if (!this.edit) {
      return "Ajouter un modèle de budget";
    }
    
    return `Modifier le modèle de budget : ${this.type.type} ${this.type.detail}`;
  }

  private initializeForms(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, this.budget ? [] : [Validators.required]],
      budget: [this.budget?.uuid || null],
      type: [null, [Validators.required]],
      classes: this.formBuilder.array([]),
      deleted: this.formBuilder.array([]),
      deletedItems: [[]]
    });

    this.classeForm = this.formBuilder.group({
      uuid: [null],
      id: [null],
      compte: [null],
      description: [null],
      sousCompte: [null, [Validators.required]],
      compteAuxilaire: [null]
    });
  }

  private loadInitialData(): void {
    if (this.budget) {
      this.loadBudgetTypes();
    }
  }

  private loadBudgetTypes(): void {
    this.typeService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe(types => {
        this.types.length = 0; // Clear existing types
        types.forEach(type => {
          this.types.push({ label: type.libelle, value: type.uuid });
        });
      });
  }

  private loadSousComptes(): void {
    this.sousCompteService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe(sousComptes => {
        this.sousComptes = sousComptes;
      });
  }

  private populateEditForm(): void {
    const data = { ...this.type };
    this.deletedRow = data.isDelete;
    this.form.patchValue(data);
    
    this.populateClassesFromData(data.optionComptes);
    this.updateBudgetOptionsFromClasses();
  }

  private populateClassesFromData(optionComptes: any[]): void {
    optionComptes.forEach(element => {
      this.classes.push(this.createClasseFormGroup(element));
    });
  }

  private createClasseFormGroup(element: any): FormGroup {
    return this.formBuilder.group({
      index: [this.classes.length + 1],
      uuid: [element.uuid],
      numero: [element.sousCompte.numero],
      numeroSous: [element.compteAuxiliaire?.numero || 0],
      libClasse: [element.sousCompte.libelleClasse],
      libCompte: [element.sousCompte?.libelleCompte || null],
      libSousCompte: [element.sousCompte ? `${element.sousCompte.numero} - ${element.sousCompte.title}` : null],
      libComptAuxilaire: [element.compteAuxiliaire ? `${element.compteAuxiliaire.numero} - ${element.compteAuxiliaire.libelle}` : null],
      description: [element.description],
      compte: [null],
      sousCompte: [element.sousCompte?.uuid || null],
      compteAuxilaire: [element.compteAuxiliaire?.uuid || null]
    });
  }

  private updateBudgetOptionsFromClasses(): void {
    this.listOptionBudgetsNormal = this.classes.value;
    this.listOptionBudgets = this.adapterStructurePourAngular(this.classes.value);
  }

  // Méthodes publiques pour les événements
  onSubmit(): void {
    if (!this.validateSubmission()) {
      return;
    }

    this.submit = true;
    if (this.form.valid) {
      this.processSubmission();
    }
  }

  private validateSubmission(): boolean {
    if (this.classes.length === 0) {
      Swal.fire(
        "Attention !",
        "Veuillez ajouter une classe au tableau avant d'enregistrer",
        "warning"
      );
      return false;
    }
    return true;
  }

  private processSubmission(): void {
    const formData = this.prepareSubmissionData();
    const files = this.uploadService.getDataFolderUpload();
    const data = this.uploadService.onSaveFormData(formData, files, null);

    this.typeService.add(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.handleSubmissionSuccess(res),
        error: (error) => this.handleSubmissionError(error)
      });
  }

  private prepareSubmissionData(): any {
    const form = this.form.value;
    form.deleted = Array.from(this.deletedItems);
    return form;
  }

  private handleSubmissionSuccess(res: any): void {
    if (res.status === "success") {
      this.modal.dismiss();
      this.modal.close("new");
      this.emitter.emit({ action: "TYPE_ADD", payload: res.data });
      this.emitter.emit({ action: "BUDGET_ADD", payload: res.data });
    }
    this.emitter.stopLoading();
  }

  private handleSubmissionError(error: any): void {
    console.error('Submission error:', error);
    this.emitter.stopLoading();
  }

  selectType(value: string): void {
    this.form.get('type')?.setValue(value || null);
  }

  selectSousCompte(value: string): void {
    this.resetCompteAuxiliaire();
    this.classeForm.get('sousCompte')?.setValue(value);
    
    const selectedSousCompte = this.sousComptes.find(item => item.uuid === value);
    if (selectedSousCompte?.comptesAuxiliaires?.length > 0) {
      this.classeAuxilaires = [...selectedSousCompte.comptesAuxiliaires];
    } else {
      this.resetSousClasseSelection();
    }
  }

  private resetCompteAuxiliaire(): void {
    this.classeAuxilaires = [];
    this.classeForm.get('compteAuxilaire')?.setValue(null);
  }

  private resetSousClasseSelection(): void {
    this.typeSousclasse = null;
  }

  addClasse(): void {
    const element = this.classeForm.value;
    
    if (!this.isClasseValid(element)) {
      this.showDuplicateWarning();
      return;
    }

    this.addClasseToForm(element);
    this.updateListOptionBudgets();
    this.resetFormAfterAdd();
  }

  private isClasseValid(element: any): boolean {
    return !this.classes.value.some((control: any) => {
      if (control.compteAuxilaire && this.classeAuxilaires.length > 0) {
        return control.sousCompte === element.sousCompte && 
               control.compteAuxilaire === element.compteAuxilaire;
      }
      return control.sousCompte === element.sousCompte;
    });
  }

  private showDuplicateWarning(): void {
    Swal.fire("Attention !", "Ce compte a été déjà ajouté!", "warning");
  }

  private addClasseToForm(element: any): void {
    const compteAuxilaire = this.classeAuxilaires.find(item => item.uuid === element.compteAuxilaire);
    const sousCompte = this.sousComptes.find(item => item.uuid === element.sousCompte);

    this.classes.push(this.createNewClasseFormGroup(element, compteAuxilaire, sousCompte));
  }

  private createNewClasseFormGroup(element: any, compteAuxilaire: any, sousCompte: any): FormGroup {
    return this.formBuilder.group({
      index: [this.classes.length + 1],
      numero: [sousCompte.numero],
      numeroSous: [compteAuxilaire?.numero || 0],
      uuid: [compteAuxilaire?.uuid || sousCompte.uuid],
      libClasse: [sousCompte.libelleClasse],
      libCompte: [sousCompte.libelleCompte],
      libSousCompte: [sousCompte?.detail || null],
      libComptAuxilaire: [compteAuxilaire?.detail || null],
      description: [element.description],
      sousCompte: [element.sousCompte],
      compteAuxilaire: [element.compteAuxilaire]
    });
  }

  private resetFormAfterAdd(): void {
    this.resetClasseForm();
    this.clearFormValues();
  }

  private resetClasseForm(): void {
    this.typeSousCompte = null;
    this.typeSousclasse = null;
    this.typeDescription = "";
    this.classeForm.reset();
  }

  private clearFormValues(): void {
    this.classeForm.patchValue({
      classe: "",
      sousCompte: "",
      description: "",
      compteAuxilaire: ""
    });
  }

  onDeleteCompteS(item: any, index: number): void {
    this.addToDeletedItems(item.uuid);
    this.removeFromClassesArray(item.uuid);
    this.removeFromNormalList(item.uuid);
    this.updateListOptionBudgets();
    this.updateFormDeletedItems();
  }

  private addToDeletedItems(uuid: string): void {
    if (uuid) {
      this.deletedItems.add(uuid);
    }
  }

  private removeFromClassesArray(uuid: string): void {
    const classesArray = this.classes;
    const itemIndex = classesArray.controls.findIndex(
      control => control.get('uuid')?.value === uuid
    );

    if (itemIndex > -1) {
      classesArray.removeAt(itemIndex);
    }
  }

  private removeFromNormalList(uuid: string): void {
    const normalIndex = this.listOptionBudgetsNormal.findIndex(element => element.uuid === uuid);
    if (normalIndex > -1) {
      this.listOptionBudgetsNormal.splice(normalIndex, 1);
    }
  }

  private updateFormDeletedItems(): void {
    this.form.patchValue({
      deletedItems: Array.from(this.deletedItems)
    });
  }

  private updateListOptionBudgets(): void {
    const currentData = this.classes.value;
    this.listOptionBudgets = this.adapterStructurePourAngular(currentData);
  }

  seeDetails(index: number, compteAux: any): void {
    this.graphVisibleLib = compteAux?.libComptAuxilaire || null;
    this.graphVisibleIndex = this.graphVisibleIndex === index ? null : index;
  }

  updateDescription(descriptionValue: string, compteAux: any): void {
    if (compteAux) {
      compteAux.description = descriptionValue;
    }
  }

  editType(compteAux: any, index: number): void {
    const valeur = this.classes.value.find(value => value.numeroSous === compteAux.numeroSous);
    if (valeur) {
      valeur.description = compteAux.description;
    }
    this.graphVisibleIndex = this.graphVisibleIndex === index ? null : index;
  }

  onClose(): void {
    this.form.reset();
    this.modal.close("ferme");
  }

  // Méthodes utilitaires améliorées
  adapterStructurePourAngular(donnees: CompteData[]): GroupedData[] {
    const resultat: Record<string, GroupedData> = {};

    donnees.forEach(element => {
      this.processElementForGrouping(element, resultat);
    });

    return this.sortAndReturnGroupedResult(resultat);
  }

  private processElementForGrouping(element: CompteData, resultat: Record<string, GroupedData>): void {
    const { libClasse, libCompte, numero, uuid, numeroSous, libSousCompte, description, libComptAuxilaire } = element;

    this.ensureClasseExists(libClasse, uuid, resultat);
    this.ensureCompteExists(libClasse, libCompte, uuid, numero, resultat);
    this.ensureSousCompteExists(libClasse, libCompte, libSousCompte, uuid, description, libComptAuxilaire, resultat);
    
    if (libComptAuxilaire) {
      this.addCompteAuxiliaire(libClasse, libCompte, libSousCompte, libComptAuxilaire, uuid, numeroSous, description, resultat);
    }
  }

  private ensureClasseExists(libClasse: string, uuid: string, resultat: Record<string, GroupedData>): void {
    if (!resultat[libClasse]) {
      resultat[libClasse] = {
        classe: libClasse,
        uuid: uuid,
        comptes: []
      };
    }
  }

  private ensureCompteExists(libClasse: string, libCompte: string, uuid: string, numero: number, resultat: Record<string, GroupedData>): void {
    const compteExist = resultat[libClasse].comptes.find(c => c.compte === libCompte);
    
    if (!compteExist) {
      resultat[libClasse].comptes.push({
        compte: libCompte,
        uuid: uuid,
        numero: numero,
        sousComptes: []
      });
    }
  }

  private ensureSousCompteExists(libClasse: string, libCompte: string, libSousCompte: string, uuid: string, description: string, libComptAuxilaire: string, resultat: Record<string, GroupedData>): void {
    const sousComptes = resultat[libClasse].comptes.find(c => c.compte === libCompte)?.sousComptes;
    const sousCompteExist = sousComptes?.find(s => s.libelle === libSousCompte);

    if (!sousCompteExist && sousComptes) {
      sousComptes.push({
        libelle: libSousCompte,
        uuid: uuid,
        description: libComptAuxilaire ? "" : description,
        comptesAuxiliaires: []
      });
    }
  }

  private addCompteAuxiliaire(libClasse: string, libCompte: string, libSousCompte: string, libComptAuxilaire: string, uuid: string, numeroSous: number, description: string, resultat: Record<string, GroupedData>): void {
    const sousCompte = resultat[libClasse].comptes
      .find(c => c.compte === libCompte)?.sousComptes
      .find(s => s.libelle === libSousCompte);

    if (sousCompte) {
      sousCompte.comptesAuxiliaires.push({
        libComptAuxilaire,
        uuid,
        numeroSous,
        description
      });
    }
  }

  private sortAndReturnGroupedResult(resultat: Record<string, GroupedData>): GroupedData[] {
    const result = Object.values(resultat);
    
    result.forEach(res => {
      // Trier les comptes auxiliaires par numéro
      res.comptes.forEach(c => {
        c.sousComptes.forEach(sc => {
          sc.comptesAuxiliaires.sort((a, b) => a.numeroSous - b.numeroSous);
        });
      });
      
      // Trier les comptes par numéro
      res.comptes.sort((a, b) => a.numero - b.numero);
    });

    return result;
  }

  // Getters pour les contrôles de formulaire
  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }

  get v(): { [key: string]: AbstractControl } {
    return this.classeForm.controls;
  }

  get classes(): FormArray {
    return this.form.get("classes") as FormArray;
  }

  get deleted(): FormArray {
    return this.form.get("deleted") as FormArray;
  }
}