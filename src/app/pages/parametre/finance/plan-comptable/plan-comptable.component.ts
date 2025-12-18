import { Component, OnInit, OnDestroy, Input, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import Swal from 'sweetalert2';

import { EditPlanComptableComponent } from './edit-plan-comptable/edit-plan-comptable.component';
import { ClasseService } from '@core/services/comptabilite/classe.service';
import { CompteService } from '@core/services/comptabilite/compte.service';
import { CompteAuxiliaireService } from '@core/services/comptabilite/compte-auxiliaire.service';
import { FilterService } from '@core/services/other/filter.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { SousCompteService } from '@core/services/comptabilite/sous-compte.service';
import { CompteAuxilliaireAddComponent } from '../compte/compte-auxilliaire/compte-auxilliaire-add/compte-auxilliaire-add.component';
import { SousCompteAddComponent } from '../compte/sous-compte/sous-compte-add/sous-compte-add.component';
import { CompteComponent } from '../compte/compte.component';
import { ClasseAddComponent } from '../classe/classe-add/classe-add.component';
import { GlobalComponent } from 'src/app/global-component';

// Interfaces pour une meilleure typification
interface ComptableItem {
  uuid: string;
  numero: string;
  libelle: string;
  comptes?: CompteItem[];
}

interface CompteItem {
  uuid: string;
  numero: string;
  libelle: string;
  sousComptes?: SousCompteItem[];
}

interface SousCompteItem {
  uuid: string;
  numero: string;
  libelle: string;
  comptesAuxiliaires?: CompteAuxiliaire[];
}

interface CompteAuxiliaire {
  uuid: string;
  numero: string;
  libelle: string;
}

interface TypeRow {
  label: string;
  value: string;
}

enum ItemType {
  CLASSE = 'CLASSE',
  COMPTE = 'COMPTE',
  SOUS_COMPTE = 'SOUS_COMPTE',
  COMPTE_AUX = 'COMPTE_AUX'
}

enum ActionType {
  CLASSES = 'CLASSES',
  COMPTES = 'COMPTES',
  SOUS_COMPTES = 'SOUS_COMPTES',
  COMPTES_AUX = 'COMPTES_AUX'
}

@Component({
  selector: 'app-plan-comptable',
  templateUrl: './plan-comptable.component.html',
  styleUrls: ['./plan-comptable.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlanComptableComponent implements OnInit, OnDestroy {
  @Input() comptables: ComptableItem[] = [];

  // Configuration
  readonly counts = GlobalComponent.counts;
  readonly typeRow: TypeRow[] = [
    { label: 'Classes', value: ActionType.CLASSES },
    { label: 'Comptes', value: ActionType.COMPTES },
    { label: 'Sous comptes', value: ActionType.SOUS_COMPTES },
    { label: 'Comptes auxiliaires', value: ActionType.COMPTES_AUX }
  ];

  // SOLUTION 1: Exposer les enums au template
  readonly ActionType = ActionType;
  readonly ItemType = ItemType;

  // État du composant
  filterCollapsed: boolean = false;
  filterForm: FormGroup;
  isLoading: boolean = false;
  hasError: boolean = false;
  errorMessage: string = '';

  // Filtres
  private filter: any = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly modalService: NgbModal,
    private readonly formBuilder: FormBuilder,
    private readonly cdr: ChangeDetectorRef,
    private readonly emitter: EmitterService,
    private readonly classeService: ClasseService,
    private readonly compteService: CompteService,
    private readonly sousCompteService: SousCompteService,
    private readonly compteAuxiliaireService: CompteAuxiliaireService,
    private readonly filterService: FilterService,
  ) {
    this.initializeFilterForm();
    this.loadInitialData();
  }

  ngOnInit(): void {
    this.setupFilterSubscription();
    this.setupEmitterSubscriptions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Méthodes d'initialisation
   initializeFilterForm(): void {
    this.filterForm = this.formBuilder.group({
      name: [''],
      dateC: [''],
      count: [this.counts[0]?.value || 10]
    });
  }

  loadInitialData(): void {
    this.isLoading = true;
    this.hasError = false;
    
    this.classeService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.comptables = res || [];
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.handleError('Erreur lors du chargement des données', error);
        }
      });
  }

  setupFilterSubscription(): void {
    this.filterForm.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        // Auto-filtrage lors des changements
        // this.onFilter();
      });
  }

  setupEmitterSubscriptions(): void {
    this.emitter.listen()
      .pipe(takeUntil(this.destroy$))
      .subscribe(event => {
        if (event.action === 'REFRESH_COMPTABLES') {
          this.loadInitialData();
        }
      });
  }

  // Méthodes de filtrage
  onFilter(event?: Event): void {
    if (event) {
      event.preventDefault();
    }

    const formValue = this.filterForm.value;
    this.isLoading = true;
    
    this.filterService.search(formValue, 'ressource/compte', null)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.filter = this.filterService.filter;
          this.comptables = res.data || [];
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.handleError('Erreur lors du filtrage', error);
        }
      });
  }

  onResetFilterForm(): void {
    this.filterForm.reset({
      name: '',
      dateC: '',
      count: this.counts[0]?.value || 10
    });
    this.loadInitialData();
  }

  toggleFilter(): void {
    this.filterCollapsed = !this.filterCollapsed;
  }

  // Méthodes d'actions
  add(type: ActionType): void {
    const componentMap = {
      [ActionType.CLASSES]: ClasseAddComponent,
      [ActionType.COMPTES]: CompteComponent,
      [ActionType.SOUS_COMPTES]: SousCompteAddComponent,
      [ActionType.COMPTES_AUX]: CompteAuxilliaireAddComponent
    };

    const component = componentMap[type];
    if (component) {
      this.modalService.dismissAll();
      this.openModal(component);
    }
  }

  editItem(item: ComptableItem | CompteItem | SousCompteItem | CompteAuxiliaire, type: ItemType): void {
    if (!item || !type) return;

    this.resetAllServices();
    this.setServiceForEdit(item, type);
    
    this.modalService.dismissAll();
    this.openModal(EditPlanComptableComponent);
  }

  deleteItem(item: ComptableItem | CompteItem | SousCompteItem | CompteAuxiliaire, type: ItemType): void {
    if (!item || !type) return;

    this.showDeleteConfirmation()
      .then((willDelete) => {
        if (willDelete.isConfirmed) {
          this.performDelete(item, type);
        }
      });
  }

  // Méthodes privées
  private resetAllServices(): void {
    this.classeService.setClasse(null);
    this.compteService.setCompte(null);
    this.sousCompteService.setSousCompte(null);
    this.compteAuxiliaireService.setCompteAux(null);
  }

  private setServiceForEdit(item: any, type: ItemType): void {
    const serviceMap = {
      [ItemType.CLASSE]: () => {
        this.classeService.edit = true;
        this.classeService.setClasse(item);
      },
      [ItemType.COMPTE]: () => {
        this.compteService.edit = true;
        this.compteService.setCompte(item);
      },
      [ItemType.SOUS_COMPTE]: () => {
        this.sousCompteService.edit = true;
        this.sousCompteService.setSousCompte(item);
      },
      [ItemType.COMPTE_AUX]: () => {
        this.compteAuxiliaireService.edit = true;
        this.compteAuxiliaireService.setCompteAux(item);
      }
    };

    const setService = serviceMap[type];
    if (setService) {
      setService();
    }
  }

  private showDeleteConfirmation(): Promise<any> {
    return Swal.fire({
      title: 'Confirmation de suppression',
      text: 'Voulez-vous vraiment supprimer cet enregistrement ?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      reverseButtons: true
    });
  }

  private performDelete(item: any, type: ItemType): void {
    const serviceMap = {
      [ItemType.CLASSE]: () => this.classeService.delete(item.uuid),
      [ItemType.COMPTE]: () => this.compteService.delete(item.uuid),
      [ItemType.SOUS_COMPTE]: () => this.sousCompteService.delete(item.uuid),
      [ItemType.COMPTE_AUX]: () => this.compteAuxiliaireService.delete(item.uuid)
    };

    const deleteService = serviceMap[type];
    if (deleteService) {
      deleteService()
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (res) => {
            if (res.status === 'success') {
              this.loadInitialData();
              this.showSuccessMessage('La suppression a été effectuée avec succès !');
            }
          },
          error: (error) => {
            this.handleError('Erreur lors de la suppression', error);
          }
        });
    }
  }

  private openModal(component: any): void {
    this.modalService.open(component, {
      ariaLabelledBy: 'modal-basic-title',
      size: 'lg',
      centered: true,
      backdrop: 'static',
      keyboard: false
    }).result.then(
      (result: any) => {
        if (result === 'new') {
          this.loadInitialData();
        }
      },
      (reason) => {
        // Modal dismissed
      }
    );
  }

  private handleError(message: string, error: any): void {
    console.error(message, error);
    this.hasError = true;
    this.errorMessage = message;
    this.isLoading = false;
    this.cdr.markForCheck();
    
    Swal.fire({
      title: 'Erreur',
      text: message,
      icon: 'error',
      confirmButtonText: 'OK'
    });
  }

  private showSuccessMessage(message: string): void {
    Swal.fire({
      title: 'Succès',
      text: message,
      icon: 'success',
      confirmButtonText: 'OK'
    });
  }

  // Méthodes de tracking pour les performances
  trackByClasse(index: number, item: ComptableItem): string {
    return item.uuid;
  }

  trackByCompte(index: number, item: CompteItem): string {
    return item.uuid;
  }

  trackBySousCompte(index: number, item: SousCompteItem): string {
    return item.uuid;
  }

  trackByCompteAux(index: number, item: CompteAuxiliaire): string {
    return item.uuid;
  }

  // Getters pour le template
  get hasComptables(): boolean {
    return this.comptables && this.comptables.length > 0;
  }

  get filterButtonIcon(): string {
    return this.filterCollapsed ? 'ri-equalizer-line' : 'ri-close-line';
  }

  get filterButtonTooltip(): string {
    return this.filterCollapsed ? 'Afficher le filtre' : 'Masquer le filtre';
  }
}