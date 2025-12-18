// parc-auto.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxPermissionsService } from 'ngx-permissions';

// Services
import { MarqueService } from '@core/services/parc-auto/marque.service';
import { ModeleService } from '@core/services/parc-auto/modele.service';
import { SerieService } from '@core/services/parc-auto/serie.service';
import { CategorieService } from '@core/services/parc-auto/categorie.service';
import { CarburantService } from '@core/services/parc-auto/carburant.service';
import { ZoneService } from '@core/services/parc-auto/zone.service';
import { CategorieReparationService } from '@core/services/parc-auto/categorie-reparation.service';
import { ParametreGeneralService } from '@core/services/setting/parametre-general.service';

// Models
import { Marque } from '@core/models/parc-auto/marque';
import { Modele } from '@core/models/parc-auto/modele';
import { Serie } from '@core/models/parc-auto/serie';
import { Categorie } from '@core/models/parc-auto/categorie';
import { Carburant } from '@core/models/parc-auto/carburant';
import { Zone } from '@core/models/parc-auto/zone';
import { CategorieReparation } from '@core/models/parc-auto/categorie-reparation';
import { ParametreGeneral } from '@core/models/setting/parametre-general';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-parc-auto',
  templateUrl: './parc-auto.component.html',
  styleUrls: ['./parc-auto.component.scss']
})
export class ParcAutoComponent implements OnInit {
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

  typeOptions = [
    { value: 'ESSENCE', label: 'Essence' },
    { value: 'DIESEL', label: 'Diesel' },
    { value: 'HYBRIDE', label: 'Hybride' },
    { value: 'ELECTRIQUE', label: 'Électrique' }
  ];
  
  // Données
  marques: Marque[] = [];
  modeles: Modele[] = [];
  series: Serie[] = [];
  categories: Categorie[] = [];
  carburants: Carburant[] = [];
  zones: Zone[] = [];
  categoriesReparations: CategorieReparation[] = [];
  
  // Formulaire des paramètres
  parametreForm: FormGroup;
  editParametre: boolean = false;
  submitParametre: boolean = false;
  required = Globals.required;
  parametreGeneral: ParametreGeneral | null = null;

  // Menus
  menus = [
    {
      id: 1,
      label: 'Marque',
      icon: 'ri-car-line',
      value: 'MARQUE',
      disabled: false
    },
    {
      id: 2,
      label: 'Type',
      icon: 'ri-roadster-line',
      value: 'MODELE',
      disabled: false
    },
    {
      id: 3,
      label: 'Série',
      icon: 'ri-numbers-line',
      value: 'SERIE',
      disabled: false
    },
    {
      id: 4,
      label: 'Catégorie',
      icon: 'ri-file-list-3-line',
      value: 'CATEGORIE',
      disabled: false
    },
    {
      id: 5,
      label: 'Energie',
      icon: 'ri-gas-station-line',
      value: 'CARBURANT',
      disabled: false
    },
    // {
    //   id: 6,
    //   label: 'Zone',
    //   icon: 'ri-map-pin-line',
    //   value: 'ZONE',
    //   disabled: false
    // },
    {
      id: 7,
      label: 'Catégorie réparation',
      icon: 'ri-tools-line',
      value: 'CATEGORIE_REPARATION',
      disabled: false
    }
  ];

  constructor(
    private fb: FormBuilder,
    private permissionsService: NgxPermissionsService,
    private marqueService: MarqueService,
    private modeleService: ModeleService,
    private serieService: SerieService,
    private categorieService: CategorieService,
    private carburantService: CarburantService,
    private zoneService: ZoneService,
    private categorieReparationService: CategorieReparationService,
    private parametreService: ParametreGeneralService,
    private emitterService: EmitterService,
    private uploadService: FolderUploadService
  ) {
    this.initPermissions();
    this.initParametreForm();
    this.initFilterForm();
    this.initBreadcrumbs();
    this.loadParametres();
  }

  ngOnInit(): void {
    // Obtenir le premier menu autorisé pour l'utilisateur
    const authorizedMenus = this.getAuthorizedMenus();
    if (authorizedMenus.length > 0) {
      this.onSelectMenu(authorizedMenus[0].value);
    } else {
      // Si aucun menu autorisé, rester sur PARAMETRE
      this.onSelectMenu('MARQUE');
    }
  }

  private initPermissions(): void {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token') || '[]');
    this.permissionsService.loadPermissions(permission);
  }

  private initParametreForm(): void {
    this.parametreForm = this.fb.group({
      uuid: [null],
      kilometrage: [null, [Validators.required, Validators.min(0)]],
      prime: [null],
      primeExterne: [null]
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
      { label: 'Parc Automobile', active: true }
    ];
  }

  private loadParametres(): void {
    this.parametreService.index().subscribe(
      res => {
        if (res) {
          this.parametreGeneral = res;
          this.parametreForm.patchValue(res);
        }
      },
      error => console.error('Erreur chargement paramètres:', error)
    );
  }

  /**
   * Obtenir la permission nécessaire pour un menu
   */
  getMenuPermission(menuValue: string): string {
    switch (menuValue) {
      case 'MARQUE':
        return 'MARQUE:LIST';
      case 'MODELE':
        return 'MODELE:LIST';
      case 'SERIE':
        return 'SERIE:LIST';
      case 'CATEGORIE':
        return 'CATEGORIE:LIST';
      case 'CARBURANT':
        return 'CARBURANT:LIST';
      case 'ZONE':
        return 'ZONE:LIST';
      case 'CATEGORIE_REPARATION':
        return 'CATEGORIE:REPARATION:LIST';
      default:
        return 'PARC_AUTO:LIST';
    }
  }

  /**
   * Vérifier si l'utilisateur a les droits pour le type actuel
   */
  hasPermissionForCurrentType(): boolean {
    const requiredPermission = this.getMenuPermission(this.currentType);
    return this.permissionsService.getPermission(requiredPermission) !== undefined;
  }

  /**
   * Obtenir la permission requise pour le type actuel
   */
  getRequiredPermission(): string {
    return this.getMenuPermission(this.currentType);
  }

  /**
   * Obtenir les menus autorisés pour l'utilisateur
   */
  getAuthorizedMenus(): any[] {
    return this.menus.filter(menu => {
      const permission = this.getMenuPermission(menu.value);
      return this.permissionsService.getPermission(permission) !== undefined;
    });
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
    switch (type) {
      case 'MARQUE':
        this.marqueService.index().subscribe(
          res => {
            this.marques = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
        break;
      
      case 'MODELE':
        this.modeleService.index().subscribe(
          res => {
            this.modeles = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
        break;
      
      case 'SERIE':
        this.serieService.index().subscribe(
          res => {
            this.series = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
        break;
      
      case 'CATEGORIE':
        this.categorieService.index().subscribe(
          res => {
            this.categories = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
        break;
      
      case 'CARBURANT':
        this.carburantService.index().subscribe(
          res => {
            this.carburants = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
        break;
      
      case 'ZONE':
        this.zoneService.index().subscribe(
          res => {
            this.zones = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
        break;
      
      case 'CATEGORIE_REPARATION':
        this.categorieReparationService.index().subscribe(
          res => {
            this.categoriesReparations = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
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
      case 'MARQUE':
      case 'MODELE':
      case 'SERIE':
      case 'CATEGORIE':
      case 'CARBURANT':
      case 'ZONE':
      case 'CATEGORIE_REPARATION':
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
   * Gestion des paramètres du parc auto
   */
  toggleEditParametre(): void {
    this.editParametre = !this.editParametre;
  }

  onSubmitParametre(): void {
    this.submitParametre = true;
    
    if (this.parametreForm.valid) {
      const formData = this.uploadService.onSaveFormData(this.parametreForm.value);
      
      this.parametreService.create(formData).subscribe(
        res => {
          if (res.status === 'success') {
            this.emitterService.emit({
              action: 'PARAMETRE_UPDATED', 
              payload: res.data
            });
            this.editParametre = false;
            this.submitParametre = false;
          }
        },
        error => {
          console.error('Erreur sauvegarde paramètres:', error);
          this.submitParametre = false;
        }
      );
    }
  }

  // Getters pour les formulaires
  get f() { return this.parametreForm.controls; }
  get filterF() { return this.filterForm.controls; }
}