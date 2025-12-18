// rh.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxPermissionsService } from 'ngx-permissions';

// Services
import { ParametreGeneralService } from '@core/services/setting/parametre-general.service';


// Models
import { Rh } from '@core/models/rh/rh';
import { Globals } from '@core/helpers/globals';
import { TokenStorageService } from '@core/services/extra/token-storage.service';


@Component({
  selector: 'app-budget',
  templateUrl: './budget.component.html',
  styleUrl: './budget.component.scss'
})
export class BudgetComponent {
// Variables de base
  currentType: string = 'MODELE';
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

  

  // Formulaire des paramètres
  parametreForm: FormGroup;
  editParametre: boolean = false;
  submitParametre: boolean = false;
  required = Globals.required;
  rh: Rh | null = null;

  // Menus
  menus = [
    {
      id: 1,
      label: 'Modèle budget',
      icon: 'ri-calendar-fill',
      value: 'MODELE',
      disabled: false
    },    
    
  ];

  constructor(
    private fb: FormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private parametreService: ParametreGeneralService
  ) {
    this.initPermissions();
    this.initParametreForm();
    this.initFilterForm();
    this.initBreadcrumbs();
    this.loadParametres();
  }

  ngOnInit(): void {
    this.onSelectMenu('MODELE');
  }

  private initPermissions(): void {
    const permission = this.tokenService.getPermissionToken();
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
      { label: 'Modèle budget', active: true }
    ];
  }

  private loadParametres(): void {
    this.parametreService.index().subscribe(
      res => {
        if (res) {
          this.rh = res;
          this.parametreForm.patchValue(res);
        }
      },
      error => console.error('Erreur chargement paramètres:', error)
    );
  }

  /**
   * Sélection d'un menu
   */
  onSelectMenu(type: string): void {
    this.currentType = type;
    this.isLoading = true;
    
    // Réinitialiser le formulaire de filtre
    this.resetFilterForm();
    
    // Mettre à jour les breadcrumbs
    this.updateBreadcrumbs(type);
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
      case 'ANNEE':
        return ['libelle', 'dateD', 'dateF'].includes(fieldName);
      
      case 'CIRCUIT':
        return ['libelle', 'code', 'type'].includes(fieldName);
      
      case 'FONCTION':
      case 'GRADE':
      case 'CATEGORIE':
      case 'MOTIF':
      case 'NATURE':
        return ['libelle', 'code'].includes(fieldName);
      
      case 'PROCESSUS':
        return ['libelle', 'description'].includes(fieldName);
      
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
}
