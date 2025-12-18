import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators, AbstractControl } from "@angular/forms";
import { NgbActiveModal, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { BsLocaleService } from "ngx-bootstrap/datepicker";
import { defineLocale, frLocale } from "ngx-bootstrap/chronos";
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import Swal from "sweetalert2/dist/sweetalert2.js";

// Models
import { Budget } from "@core/models/budget/budget";
import { Departement } from "@core/models/setting/departement";
import { Direction } from "@core/models/setting/direction";
import { Service } from "@core/models/setting/service";

// Services
import { BudgetService } from "@core/services/budget/budget.service";
import { DepartementService } from "@core/services/setting/departement.service";
import { DirectionService } from "@core/services/setting/direction.service";
import { ServiceService } from "@core/services/setting/service.service";
import { TypeService } from "@core/services/budget/type.service";
import { EmitterService } from "@core/services/extra/emitter.service";
import { DateHelperService } from "@core/helpers/date-helper.service";
import { TypeShowComponent } from "@pages/parametre/budget/type/type-show/type-show.component";
import { FolderUploadService } from "@core/services/other/folder-upload.service";
import { AnneeService } from "@core/services/setting/annee.service";
import { Annee } from "@core/models/setting/annee";

// Interfaces
interface StructureOption {
    label: string;
    value: string;
}

interface TypeOption {
    label: string;
    value: string;
}

interface BudgetType {
    uuid: string;
    typeUuid: string;
    libelle: string;
    libelleType: string;
    type: string;
    annee: string;
}

interface FormState {
    isLoading: boolean;
    isSubmitting: boolean;
    hasUnsavedChanges: boolean;
}

defineLocale("fr", frLocale);

@Component({
    selector: "app-budget-add",
    templateUrl: "./budget-add.component.html",
    styleUrls: ["./budget-add.component.scss"],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class BudgetAddComponent implements OnInit, OnDestroy {
    // Configuration
    readonly title: string;
    readonly structures: StructureOption[] = [
        { label: "Direction", value: "DIRECTION" },
        { label: "Unité", value: "UNITE_COORDINATION" }, // Corrigé la typo
        { label: "Conseil d'Administration", value: "CONSEIL" }
    ];

    readonly budgetCategorie: TypeOption[] = [
        { label: "Fonctionnement", value: "FONCTIONNEMENT" },
        { label: "Projet", value: "PROJET" }
    ];

    readonly budgetTypes: TypeOption[] = [
        { label: "Planifié", value: "PLANNING" },
        { label: "Final", value: "FINAL" }
    ];

    // Selected values
    anneeSelected: any = null;
    typeSelected: any = null;
    filesContent: any;


    typeListStructure:any
    typeListDirection:any
    typeListDepartement:any
    typeListService:any
    
    // Forms
    form: FormGroup;
    classeForm: FormGroup;

    // Data
    budget: Budget;
    directions: Direction[] = [];
    departements: Departement[] = [];
    services: Service[] = [];
    annees: Annee[] = [];

    // State
    formState: FormState = {
        isLoading: false,
        isSubmitting: false,
        hasUnsavedChanges: false
    };

    // Selection states
    selectedValues = {
        annee: null,
        modele: null,
        type: null,
        structure: [],
        direction: [],
        departement: [],
        service: []
    };

    // Edit mode
    readonly edit: boolean;

    // Files
    files: any[] = [];
    inFiles: any[] = [];

    // Cleanup
    private readonly destroy$ = new Subject<void>();

    constructor(
        public modal: NgbActiveModal,
        private readonly modalService: NgbModal,
        private readonly formBuilder: FormBuilder,
        private readonly cdr: ChangeDetectorRef,
        private readonly localeService: BsLocaleService,
        private readonly emitter: EmitterService,
        private readonly budgetService: BudgetService,
        private readonly typeService: TypeService,
        private readonly departementService: DepartementService,
        private readonly directionService: DirectionService,
        private readonly serviceService: ServiceService,
        private uploadService: FolderUploadService,
        private anneeService: AnneeService,
        
    ) {
        this.localeService.use("fr");
        this.edit = this.budgetService.edit;
        this.budget = this.budgetService.getBudget();
        this.title = this.edit ? "Modifier l'élaboration du budget" : "Élaboration du budget";

        this.initializeForms();
    }

    ngOnInit(): void {
        this.setupFormSubscriptions();
        this.loadInitialData();

        if (this.edit) {
            this.populateEditForm();
        }
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    // Initialization
    private initializeForms(): void {
        this.form = this.formBuilder.group({
            uuid: [null],
            id: [null],
            type: ["PLANNING", [Validators.required]],
            annee: [null, [Validators.required]],
            categorie: ["FONCTIONNEMENT", [Validators.required]],
            structure: [[]],
            direction: [[]],
            departement: [[]],
            service: [[]],
            debutEx: [null, [Validators.required]],
            finEx: [null, [Validators.required]],
            debutP: [null],
            finP: [null],
            classes: this.formBuilder.array([]),
            deleted: this.formBuilder.array([])
        });

        this.classeForm = this.formBuilder.group({
            uuid: [null],
            typeUuid: [null, [Validators.required]],
            libelle: [null],
            libelleType: [null]
        });
    }

    private setupFormSubscriptions(): void {
        // Track form changes
        this.form.valueChanges
            .pipe(
                debounceTime(300),
                distinctUntilChanged(),
                takeUntil(this.destroy$)
            )
            .subscribe(() => {
                this.formState.hasUnsavedChanges = true;
                this.cdr.markForCheck();
            });

        // Structure changes
        this.form.get('structure')?.valueChanges
            .pipe(takeUntil(this.destroy$))
            .subscribe(structures => {
                this.handleStructureChange(structures);
            });

        // Direction changes
        this.form.get('direction')?.valueChanges
            .pipe(takeUntil(this.destroy$))
            .subscribe(directions => {
                this.handleDirectionChange(directions);
            });

        // Department changes
        this.form.get('departement')?.valueChanges
            .pipe(takeUntil(this.destroy$))
            .subscribe(departements => {
                this.handleDepartmentChange(departements);
            });

        // Type changes
        this.form.get('type')?.valueChanges
            .pipe(takeUntil(this.destroy$))
            .subscribe(type => {
                this.handleTypeChange(type);
            });
    }

    private loadInitialData(): void {
        this.formState.isLoading = true;
        this.cdr.markForCheck();
        this.anneeService.index().subscribe(res => {
        this.annees = res
      }, error => {});

        this.loadDirections().finally(() => {
            this.formState.isLoading = false;
            this.cdr.markForCheck();
        });
    }

    // Data loading
    private async loadDirections(): Promise<void> {
        try {
            this.directions = await this.directionService.index(null).toPromise();
        } catch (error) {
            console.error('Error loading directions:', error);
            this.showError('Erreur lors du chargement des directions');
        }
    }

    private async loadDepartements(directionUuid: string): Promise<void> {
        try {
            this.departements = await this.departementService.index(null, directionUuid).toPromise();
            this.cdr.markForCheck();
        } catch (error) {
            console.error('Error loading departements:', error);
            this.showError('Erreur lors du chargement des départements');
        }
    }

    private async loadServices(departementUuid: string): Promise<void> {
        try {
            this.services = await this.serviceService.index(null, null, departementUuid).toPromise();
            this.cdr.markForCheck();
        } catch (error) {
            console.error('Error loading services:', error);
            this.showError('Erreur lors du chargement des services');
        }
    }

    private populateEditForm(): void {
        if (!this.budget) return;
        const data = { ...this.budget };
        if (data.debutP) data.debutP = DateHelperService.fromJsonDate(data.debutP);
        if (data.finP) data.finP = DateHelperService.fromJsonDate(data.finP);
        if (data.debutEx) data.debutEx = DateHelperService.fromJsonDate(data.debutEx);
        if (data.finEx) data.finEx = DateHelperService.fromJsonDate(data.finEx);
        console.log('data',data)
        this.typeListStructure = data.structures;
        this.typeListDirection = data.directions;
        this.typeListDepartement = data.departements;
        this.typeListService = data.services;

        this.selectedValues = {
            annee: data.annee,
            type: data.type,
            modele : null,
            structure: data.structures || [],
            direction: data.directions || [],
            departement: data.departements || [],
            service: data.services || []
        };

        console.log('selectedValues',this.selectedValues)

        this.anneeSelected = data.annee;        
        this.form.patchValue(data);
        if (data.typeBudgets) {
            data.typeBudgets.forEach((element: any) => {
                this.addBudgetTypeToForm(element);
            });
        }
        this.loadFiles(data.folder);
    }

    private addBudgetTypeToForm(element: any): void {
        this.classes.push(
            this.formBuilder.group({
                index: [this.classes.length + 1],
                uuid: [element.uuid],
                id: [element.id],
                typeUuid: [element.typeUuid],
                libelleType: [element.libelleType],
                libelle: [element.libelle],
                type: [element.type],
                annee: [element.annee]
            })
        );
        this.cdr.markForCheck();
    }

 
    handleStructureChange(structures: string[]): void {
        this.selectedValues.structure = structures;

        // Reset dependent fields
        this.form.patchValue({
            direction: [],
            departement: [],
            service: []
        });

        this.departements = [];
        this.services = [];

        this.cdr.markForCheck();
    }

    handleDirectionChange(directions: string[]): void {
        this.selectedValues.direction = directions;

        // Reset dependent fields
        this.form.patchValue({
            departement: [],
            service: []
        });

        this.services = [];

        // Load departements for single direction
        if (directions && directions.length === 1) {
            this.loadDepartements(directions[0]);
        } else {
            this.departements = [];
            this.cdr.markForCheck();
        }
    }

    handleDepartmentChange(departements: string[]): void {
        this.selectedValues.departement = departements;

        // Reset service field
        this.form.patchValue({ service: [] });

        // Load services for single department
        if (departements && departements.length === 1) {
            this.loadServices(departements[0]);
        } else {
            this.services = [];
            this.cdr.markForCheck();
        }
    }

    handleTypeChange(type: string): void {
        // Si c'est un budget final, on n'a pas besoin de planification
        if (type === 'FINAL') {
            // Remove validators pour les dates de planification
            this.form.get('debutP')?.clearValidators();
            this.form.get('finP')?.clearValidators();
            this.form.get('structure')?.clearValidators();
            
            // Clear les valeurs
            this.form.patchValue({
                debutP: null,
                finP: null,
                structure: []
            });
        } else {
            // Add validators back
            this.form.get('debutP')?.setValidators([Validators.required]);
            this.form.get('finP')?.setValidators([Validators.required]);
            this.form.get('structure')?.setValidators([Validators.required]);
        }

        // Update validators
        this.form.get('debutP')?.updateValueAndValidity();
        this.form.get('finP')?.updateValueAndValidity();
        this.form.get('structure')?.updateValueAndValidity();

        this.cdr.markForCheck();
    }

    // Entity selection
    setAnneeUuid(uuid: string): void {
        this.f['annee'].setValue(uuid || null);
        this.selectedValues.annee = uuid;
        this.cdr.markForCheck();
    }

    setTypeUuid(uuid: string): void {
        console.log('Type UUID:', uuid);        
        this.selectedValues.modele = uuid;
        if (uuid) {
            this.loadBudgetType(uuid);
        }else {
            this.typeSelected = null
        }
    }

    private async loadBudgetType(uuid: string): Promise<void> {
        try {
            const response = await this.typeService.show(uuid).toPromise();
            this.selectedValues.type = response.data;
            this.cdr.markForCheck();
        } catch (error) {
            console.error('Error loading budget type:', error);
            this.showError('Erreur lors du chargement du type de budget');
        }
    }

    // Budget type management
    addBudgetType(): void {
        if (!this.selectedValues.type) {
            this.showWarning('Veuillez sélectionner un modèle de budget');
            return;
        }

        if (this.isBudgetTypeAlreadyAdded(this.selectedValues.type.uuid)) {
            this.showWarning('Ce type de budget a déjà été ajouté');
            return;
        }

        this.classes.push(
            this.formBuilder.group({
                index: [this.classes.length + 1],
                uuid: [null],
                id: [null],
                typeUuid: [this.selectedValues.type.uuid, [Validators.required]],
                libelleType: [this.selectedValues.type.title],
                libelle: [this.selectedValues.type.libelle],
                type: [this.selectedValues.type.type],
                annee: [this.selectedValues.type.annee]
            })
        );

        this.resetBudgetTypeSelection();
        this.cdr.markForCheck();
    }

    private isBudgetTypeAlreadyAdded(typeUuid: string): boolean {
        return this.classes.value.some((item: any) => item.typeUuid === typeUuid);
    }

    private resetBudgetTypeSelection(): void {
        this.selectedValues.modele = null;
        this.typeSelected = null;
        this.classeForm.reset();
    }

    deleteBudgetType(index: number): void {
        const item = this.classes.at(index).value;

        this.classes.removeAt(index);

        // Add to deleted array if it has an existing UUID
        if (item.uuid) {
            this.deleted.push(
                this.formBuilder.group({
                    uuid: [item.uuid]
                })
            );
        }

        this.cdr.markForCheck();
    }

    showBudgetTypeDetails(item: BudgetType): void {
         this.typeService.show(item.typeUuid).subscribe((res: any) => {
            if (res) {
                let data = res.data;
                this.typeService.setType(data);
                this.modale(
                    TypeShowComponent,
                    "modal-basic-title",
                    "xl",
                    true,
                    "static"
                );
            }
            });
    }

    // Date validation
    onChangeDate(): void {
        console.log('Validation dates planification');

        if (this.f['debutP'].value && this.f['finP'].value) {
            const compare = DateHelperService.compareNgbDateStruct(
                this.f['debutP'].value,
                this.f['finP'].value
            );
            
            if (!compare) {
                Swal.fire(
                    "Attention !",
                    "La date de début ne peut être supérieure à la date de fin !",
                    "warning"
                );
                this.form.get("finP")?.reset();
            }
        }
    }

    onChangeDateEx(): void {
        console.log('Validation dates exercice');

        if (this.f['debutEx'].value && this.f['finEx'].value) {
            const compare = DateHelperService.compareNgbDateStruct(
                this.f['debutEx'].value,
                this.f['finEx'].value
            );
            
            if (!compare) {
                Swal.fire(
                    "Attention !",
                    "La date de début ne peut être supérieure à la date de fin !",
                    "warning"
                );
                this.form.get("finEx")?.reset();
            }
        }
    }

    onChangeType(): void {
        if(this.f['type'].value === 'FINAL') {
            this.form.get('debutP')?.setValue(null);
            this.form.get('finP')?.setValue(null);
            this.form.get('structure')?.setValue(null);
            this.form.get('direction')?.setValue(null);
            this.form.get('departement')?.setValue(null);
            this.form.get('service')?.setValue(null);
            this.form.get('debutP')?.setValue(null);
            this.form.get('finP')?.setValue(null);
        }          
    }

    // Form submission
    onSubmit(): void {
        if (this.classes.length === 0) {
            this.showWarning('Veuillez ajouter au moins un modèle de budget');
            return;
        }

        if (!this.form.valid) {
            this.markFormGroupTouched(this.form);
            this.showValidationErrors();
            return;
        }

        this.formState.isSubmitting = true;
        this.cdr.markForCheck();

        const formData = this.prepareFormData();
        const serviceMethod = this.edit ? this.budgetService.update({...formData, uuid : this.budget.uuid}) : this.budgetService.add(formData);        

        console.log('serviceMethod',serviceMethod)
        serviceMethod
            .pipe(takeUntil(this.destroy$))
            .subscribe({
                next: (response) => this.handleSubmitSuccess(response),
                error: (error) => this.handleSubmitError(error)
            });
    }

    private prepareFormData(): any {
        const formValue = { ...this.form.value };
        
        // Add files handling logic here if needed              
      const files = this.uploadService.getDataFolderUpload();
      const data = this.uploadService.onSaveFormData(formValue, files, null);
        
        return data;
    }

    private handleSubmitSuccess(response: any): void {
        this.formState.isSubmitting = false;
        this.formState.hasUnsavedChanges = false;

        if (response.status === "success") {
            const action = this.edit ? "BUDGET_UPDATE" : "BUDGET_ADD";
            this.emitter.emit({ action, payload: response });
            
            const message = this.edit ? 
                'Budget modifié avec succès' : 
                'Budget enregistré avec succès';
            
            this.showSuccess(message);
            this.modal.close("success");
        } else {
            this.handleSubmitError(response);
        }
    }

    private handleSubmitError(error: any): void {
        this.formState.isSubmitting = false;
        this.cdr.markForCheck();

        console.error('Submit error:', error);
        
        let errorMessage = 'Erreur lors de l\'enregistrement du budget';
        
        if (error.error && error.error.message) {
            errorMessage = error.error.message;
        } else if (error.message) {
            errorMessage = error.message;
        }
        
        this.showError(errorMessage);
    }

    private loadFiles(folder: any): void {
        // Implementation for file loading
        if (folder) {
            this.filesContent = this.uploadService.onLoadFiles(folder)    
            this.files = this.filesContent.files;
            this.inFiles = this.filesContent.inFiles; 
            console.log('Load files for folder:', folder);
            // Implement file loading logic here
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

    private showValidationErrors(): void {
        const errors = this.getFormErrors();
        if (errors.length > 0) {
            this.showError(`Veuillez corriger les erreurs suivantes:\n${errors.join('\n')}`);
        }
    }

    private getFormErrors(): string[] {
        const errors: string[] = [];

        Object.keys(this.form.controls).forEach(key => {
            const control = this.form.get(key);
            if (control?.errors && control.touched) {
                const fieldErrors = Object.keys(control.errors);
                errors.push(`${key}: ${fieldErrors.join(', ')}`);
            }
        });

        return errors;
    }

    // Modal actions
    onClose(): void {
        if (this.formState.hasUnsavedChanges) {
            this.confirmClose();
        } else {
            this.closeModal();
        }
    }

    private confirmClose(): void {
        Swal.fire({
            title: 'Modifications non sauvegardées',
            text: 'Voulez-vous vraiment fermer sans sauvegarder?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Fermer',
            cancelButtonText: 'Annuler'
        }).then((result) => {
            if (result.isConfirmed) {
                this.closeModal();
            }
        });
    }

    private closeModal(): void {
        this.form.reset();
        this.modal.close("close");
    }

    onReset(): void {
        Swal.fire({
            title: 'Réinitialiser le formulaire',
            text: 'Toutes les données saisies seront perdues',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Réinitialiser',
            cancelButtonText: 'Annuler'
        }).then((result) => {
            if (result.isConfirmed) {
                this.resetForm();
            }
        });
    }

    private resetForm(): void {
        this.form.reset();
        this.classeForm.reset();
        
        // Reset default values
        this.form.patchValue({
            type: 'PLANNING',
            categorie: 'FONCTIONNEMENT'
        });
        
        this.selectedValues = {
            annee: null,
            type: null,
            modele: null,
            structure: [],
            direction: [],
            departement: [],
            service: []
        };
        
        this.anneeSelected = null;
        this.typeSelected = null;
        this.departements = [];
        this.services = [];
        this.formState.hasUnsavedChanges = false;
        
        this.cdr.markForCheck();
    }

    // Notification methods
    private showSuccess(message: string): void {
        Swal.fire({
            title: 'Succès',
            text: message,
            icon: 'success',
            timer: 3000,
            showConfirmButton: false
        });
    }

    private showError(message: string): void {
        Swal.fire({
            title: 'Erreur',
            text: message,
            icon: 'error',
            confirmButtonText: 'OK'
        });
    }

    private showWarning(message: string): void {
        Swal.fire({
            title: 'Attention',
            text: message,
            icon: 'warning',
            confirmButtonText: 'OK'
        });
    }

      modale(component, type, size, center, backdrop) {
            this.modalService
            .open(component, {
                ariaLabelledBy: type,
                size: size,
                centered: center,
                backdrop: backdrop
            })
            .result.then(
                (result: any) => {},
                reason => {}
            );
        }

    // Getters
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

    get isFormValid(): boolean {
        return this.form.valid && this.classes.length > 0;
    }

    get canSubmit(): boolean {
        return this.isFormValid && !this.formState.isSubmitting;
    }
}