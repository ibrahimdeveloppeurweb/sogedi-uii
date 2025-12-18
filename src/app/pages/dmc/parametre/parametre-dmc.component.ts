import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Globals} from "@core/helpers/globals";
import {EmitterService} from "@services/extra/emitter.service";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {NgxPermissionsService} from "ngx-permissions";
import {TypeOsService} from "@services/dmc/type-os.service";
import {ModeleDqService} from "@services/dmc/modele-dq.service";
import {RessourceDqService} from "@services/dmc/ressource-dq.service";

@Component({
    selector: 'app-parametre-dmc',
    templateUrl: './parametre-dmc.component.html',
    styleUrls: ['./parametre-dmc.component.scss']
})
export class ParametreDmcComponent implements OnInit {
    // Variables de base
    currentType: string = 'PARAMETRE';
    isLoading: boolean = false;
    breadCrumbItems: Array<{}> = [];

    // État du filtre
    filterCollapsed: boolean = false;
    filterForm!: FormGroup;

    // Options de filtrage
    counts = [
        { label: '10', value: 10 },
        { label: '25', value: 25 },
        { label: '50', value: 50 },
        { label: '100', value: 100 }
    ];

    // Données
    modeles: any[] = [];
    ressources: any[] = [];
    types: any[] = [];

    // Formulaire des paramètres
    parametreForm: FormGroup;
    editParametre: boolean = false;
    submitParametre: boolean = false;
    required = Globals.required;

    // Menus
    menus = [
        {
            id: 1,
            label: 'Modèles DQ',
            icon: 'ri-file-copy-2-fill',
            value: 'MODELE_DQ',
            disabled: false
        },
        {
            id: 2,
            label: 'Ressources DQ',
            icon: 'ri-git-branch-fill',
            value: 'RESSOURCE_DQ',
            disabled: false
        },
        {
            id: 3,
            label: 'Types d\'OS',
            icon: ' ri-file-info-fill',
            value: 'TYPE_OS',
            disabled: false
        },


    ];

    constructor(
        private fb: FormBuilder,
        private emitterService: EmitterService,
        private uploadService: FolderUploadService,
        private permissionsService: NgxPermissionsService,
        private typeOsService: TypeOsService,
        private modelDqService: ModeleDqService,
        private ressourceService: RessourceDqService
    ) {
        this.initPermissions();
        this.initParametreForm();
        this.initFilterForm();
        this.initBreadcrumbs();
    }

    ngOnInit(): void {
        this.onSelectMenu('MODELE_DQ');
    }

    private initPermissions(): void {
        const permission = JSON.parse(localStorage.getItem('sgd_permission_token') || '[]');
        this.permissionsService.loadPermissions(permission);
    }

    private initParametreForm(): void {
        this.parametreForm = this.fb.group({
            uuid: [null],
            prime: [null, [Validators.required]],
            primeExterne: [null, [Validators.required]],
            kilometrage: [null]
        });
    }

    private initFilterForm(): void {
        this.filterForm = this.fb.group({
            libelle: [''],
            code: [''],
            type: [''],
            dateD: [''],
            dateF: [''],
            description: [''],
            count: [25]
        });
    }

    private initBreadcrumbs(): void {
        this.breadCrumbItems = [
            { label: 'Paramètres' },
            { label: 'Ressources Humaines', active: true }
        ];
    }

    /**
     * Sélection d'un menu
     */
    onSelectMenu(type: string): void {
        this.currentType = type;
        this.isLoading = true;

        // Réinitialiser le formulaire de filtre
        this.resetFilterForm();

        // Charger les données
        this.loadData(type);

        // Mettre à jour les breadcrumbs
        this.updateBreadcrumbs(type);
    }




    /**
     * Chargement des données selon le type
     */
    private loadData(type: string): void {
        console.log(type)
        switch (type) {
            case 'MODELE_DQ':
                this.modelDqService.index().subscribe(
                    res => {
                        this.modeles = (res || []).map(item => Globals.formatCreatedAt(item));
                        this.isLoading = false;
                        console.log(this.modeles)
                    },
                    error => this.handleError(error)
                );
                break;
            case 'RESSOURCE_DQ':
                this.ressourceService.index().subscribe(
                    res => {
                        this.ressources = (res || []).map(item => Globals.formatCreatedAt(item));
                        this.isLoading = false;
                        console.log(this.ressources)

                    },
                    error => this.handleError(error)

                );

                break;

            case 'TYPE_OS':
                this.typeOsService.index().subscribe(
                    res => {
                        this.types = (res || []).map(item => Globals.formatCreatedAt(item));
                        this.isLoading = false;
                        console.log(this.types)
                    },
                    error => this.handleError(error)
                );
                break;

            default:
                this.isLoading = false;
        }
    }
    private handleError(error: any): void {
        console.error('Erreur de chargement:', error);
        this.isLoading = false;
    }

    private updateBreadcrumbs(type: string): void {
        const menu = this.menus.find(m => m.value === type);
        if (menu) {
            this.breadCrumbItems = [
                { label: 'Paramètres' },
                { label: menu.label, active: true }
            ];
        }
    }

    onResetFilterForm(): void {
        this.resetFilterForm();
        this.loadData(this.currentType);
    }

    private resetFilterForm(): void {
        this.filterForm.patchValue({
            libelle: '',
            code: '',
            type: '',
            dateD: '',
            dateF: '',
            description: '',
            count: 25
        });
    }

    /**
     * Vérifie quels champs afficher selon le type
     */
    shouldShowField(fieldName: string): boolean {
        switch (this.currentType) {
            case 'MODELE_DQ':
                return ['libelle', 'code'].includes(fieldName);

            case 'RESSOURCE_DQ':
                return ['libelle', 'code'].includes(fieldName);

            case 'TYPE_OS':
                return ['libelle', 'code'].includes(fieldName);

            default:
                return false;
        }
    }

    /**
     * Récupère le placeholder selon le type et le champ
     */
    getFieldPlaceholder(fieldName: string): string {
        switch (fieldName) {
            case 'libelle':
                return `Libellé ${this.getCurrentTypeLabel().toLowerCase()}`;
            case 'code':
                return `Code ${this.getCurrentTypeLabel().toLowerCase()}`;
            case 'description':
                return 'Description';
            case 'dateD':
                return 'Date de début';
            case 'dateF':
                return 'Date de fin';
            default:
                return '';
        }
    }

    private getCurrentTypeLabel(): string {
        const menu = this.menus.find(m => m.value === this.currentType);
        return menu ? menu.label : '';
    }

    /**
     * Vérifier si un menu est actif
     */
    isMenuActive(value: string): boolean {
        return this.currentType === value;
    }

    /**
     * Track by function pour les menus
     */
    trackByMenu(index: number, item: any): any {
        return item.id;
    }

    /**
     * Gestion des paramètres RH
     */
    toggleEditParametre(): void {
        this.editParametre = !this.editParametre;
    }

    // Getters pour les formulaires
    get f() { return this.parametreForm.controls; }
}
