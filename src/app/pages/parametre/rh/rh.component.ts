// rh.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxPermissionsService } from 'ngx-permissions';

// Services
import { CircuitService } from '@core/services/setting/circuit.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { FonctionService } from '@core/services/rh/fonction.service';
import { GradeService } from '@core/services/rh/grade.service';
import { CategorieRhService } from '@core/services/rh/categorie.service';
import { SystemeService } from '@core/services/setting/systeme.service';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';
import { NatureService } from '@core/services/rh/nature.service';
import { ParametreGeneralService } from '@core/services/setting/parametre-general.service';


// Models
import { Circuit } from '@core/models/setting/circuit';
import { Annee } from '@core/models/setting/annee';
import { Fonction } from '@core/models/rh/fonction';
import { Grade } from '@core/models/rh/grade';
import { Categorie } from '@core/models/rh/categorie';
import { Systeme } from '@core/models/setting/systeme';
import { AbsenceMotif } from '@core/models/rh/absence-motif';
import { Nature } from '@core/models/rh/nature';
import { Rh } from '@core/models/rh/rh';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Valideur } from '@core/models/setting/valideur';
import { ValideurService } from '@core/services/setting/valideur.service';
import { JourFerieService } from '@core/services/setting/jour-ferie.service copy';
import { JourFerie } from '@core/models/setting/jour-ferie';
import { PrimeService } from '@core/services/rh/prime.service';
import { Prime } from '@core/models/rh/prime';

@Component({
  selector: 'app-rh',
  templateUrl: './rh.component.html',
  styleUrls: ['./rh.component.scss']
})
export class RhComponent implements OnInit {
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
    { value: 'PHYSIQUE', label: 'Physique' },
    { value: 'VIRTUEL', label: 'Virtuel' },
    { value: 'MIXTE', label: 'Mixte' }
  ];
  
  // Données
  circuits: Circuit[] = [];
  annees: Annee[] = [];
  feries: JourFerie[] = [];
  fonctions: Fonction[] = [];
  grades: Grade[] = [];
  primes: Prime[] = [];
  categories: Categorie[] = [];
  processus: Systeme[] = [];
  motifs: AbsenceMotif[] = [];
  natures: Nature[] = [];
  valideurs: Valideur[] = [];
  primeCategories: any[] = [];
  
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
      label: 'Année d\'exercice',
      icon: 'ri-calendar-fill',
      value: 'ANNEE',
      disabled: false
    },   
     {
      id: 2,      
      label: 'Circuit validation',
      icon: 'ri-git-branch-fill',
      value: 'CIRCUIT',
      disabled: false
    },     
    {
      id: 3,
      label: 'Liste de valideurs',
      icon: 'ri-user-fill',
      value: 'VALIDEUR',
      disabled: false
    },
    {
      id: 4,
      label: 'Processus validation',
      icon: 'ri-flow-chart',
      value: 'PROCESSUS',
      disabled: false
    },
    {
      id: 5,
      label: 'Fonction',
      icon: 'ri-briefcase-fill',
      value: 'FONCTION',
      disabled: false
    },
    // {
    //   id: 6,
    //   label: 'Catégorie',
    //   icon: 'ri-bookmark-fill',
    //   value: 'CATEGORIE',
    //   disabled: false
    // },
    {
      id: 7,
      label: 'Catégorie socio-professionnelle',
      icon: 'ri-medal-fill',
      value: 'GRADE',
      disabled: false
    },
    {
      id: 8,
      label: 'Motifs d\'absence',
      icon: 'ri-user-unfollow-fill',
      value: 'MOTIF',
      disabled: false
    },    
    {
      id: 9,
      label: 'Catégorie prime  ',
      icon: 'ri-settings-fill',
      value: 'PRIME_CATEGORIE',
      disabled: false
    },
    {
      id: 10,
      label: 'Prime mission',
      icon: 'ri-settings-3-fill',
      value: 'PRIME',
      disabled: false
    }, 
     {
      id: 10,
      label: 'Jours fériés',
      icon: 'ri-calendar-fill',
      value: 'FERIE',
      disabled: false
    }, 
    
    // {
    //   id: 7,
    //   label: 'Nature des Risques',
    //   icon: 'ri-shield-cross-fill',
    //   value: 'NATURE',
    //   disabled: false
    // },
    
    
  ];

  constructor(
    private fb: FormBuilder,
    private anneeService: AnneeService,
    private gradeService: GradeService,
    private primeService: PrimeService,    
    private natureService: NatureService,
    private systemeService: SystemeService,
    private circuitService: CircuitService,
    private emitterService: EmitterService,
    private valideurService: ValideurService,
    private fonctionService: FonctionService,
    private uploadService: FolderUploadService,
    private categorieService: CategorieRhService,
    private absenceMotifService: AbsenceMotifService,
    private permissionsService: NgxPermissionsService,
    private parametreService: ParametreGeneralService,
    private jourFerieService: JourFerieService,
  ) {
    this.initPermissions();
    this.initParametreForm();
    this.initFilterForm();
    this.initBreadcrumbs();
    this.loadParametres();
  }

  ngOnInit(): void {
    this.onSelectMenu('ANNEE');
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
      case 'CIRCUIT':
        this.circuitService.index().subscribe(
          res => {
            this.circuits = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
      break;
      case 'VALIDEUR':
        this.valideurService.index().subscribe(
          res => {
            this.valideurs = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
            console.log(this.valideurs)

          },
          error => this.handleError(error)

        );        
      break;
      
      case 'ANNEE':
        this.anneeService.index().subscribe(
          res => {
            this.annees = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
        break;
      
      case 'FONCTION':
        this.fonctionService.index().subscribe(
          res => {
            this.fonctions = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
      break;
      
      case 'GRADE':
        this.gradeService.index().subscribe(
          res => {
            this.grades = (res || []).map(item => Globals.formatCreatedAt(item));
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
      
      case 'PROCESSUS':
        this.systemeService.index().subscribe(
          res => {
            // Pour les processus, formatage spécial avec libellé du circuit
            this.processus = (res || []).map(item => {
              const formatted = Globals.formatCreatedAt(item);
              return {
                ...formatted,
                libelle: item.circuit?.libelle || 'Non défini',
                nombreValidation: item.nb || 0
              };
            });
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
      break;
      
      case 'MOTIF':
        this.absenceMotifService.index().subscribe(
          res => {
            this.motifs = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;          
          },
          error => this.handleError(error)
        );
      break;
      
      case 'NATURE':
        this.natureService.index().subscribe(
          res => {
            this.natures = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
      break;

      case 'FERIE':
        this.jourFerieService.index().subscribe(
          res => {
            this.feries = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          error => this.handleError(error)
        );
      break;

      case 'PRIME':
        this.primeService.index().subscribe(
          res => {
            this.primes = (res || []).map(item => Globals.formatCreatedAt(item));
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
      case 'VALIDATEUR':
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