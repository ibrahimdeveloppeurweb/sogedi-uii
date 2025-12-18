import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import { TransfertCarte } from '@core/models/parc-auto/transfert-carte';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CarteCarburantService } from '@core/services/parc-auto/carte-carburant.service';
import { TransfertCarteService } from '@core/services/parc-auto/transfert-carte.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
// Import supprimé car non utilisé

@Component({
  selector: 'app-transfert-carte-add',
  templateUrl: './transfert-carte-add.component.html',
  styleUrls: ['./transfert-carte-add.component.scss']
})
export class TransfertCarteAddComponent implements OnInit, OnDestroy {

  /** Données de référence de la modale */
  @Input() modalRefData: any;

  /** Titre de la modale */
  title: string = '';
  
  /** Formulaire principal */
  form: UntypedFormGroup;
  
  /** Carte à débiter sélectionnée */
  carteDebitSelected: string | null = null;
  
  /** Carte à créditer sélectionnée */
  carteCreditSelected: string | null = null;
  
  /** Mode édition */
  edit: boolean = false;
  
  /** Formulaire soumis */
  submitted: boolean = false;
  
  /** Messages d'erreur requis */
  validator = GlobalComponent.validation;
  
  /** Liste des cartes carburant */
  carteList: CarteCarburant[] = [];
  
  /** Transfert de carte en cours d'édition */
  transfertCarte: TransfertCarte | null = null;
  
  /** Indicateur de chargement */
  loading: boolean = false;
  
  /** Subject pour gérer la désinscription des observables */
  private destroy$ = new Subject<void>();
  /**
   * Constructeur du composant
   */
  constructor(
    public activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private emitter: EmitterService,
    private carteCarburantService: CarteCarburantService,
    private transfertCarteService: TransfertCarteService,
    private toastr: ToastrService
  ) {
    this.initForm();
  }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.transfertCarte = this.modalRefData?.transfertCarte;
    
    if (this.edit && this.transfertCarte) {
      this.title = 'Modifier le transfert ' + (this.transfertCarte['identifiant'] || '');
    } else {
      this.title = 'Faire un transfert carte à carte';
    }
    
    this.loadData();
  }
  
  /**
   * Nettoyage à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  /**
   * Charge les données nécessaires au composant
   */
  loadData(): void {
    this.loading = true;
    
    // Récupération de la liste des cartes carburant
    this.carteCarburantService.index()
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: (data: CarteCarburant[]) => {
          this.carteList = data;
          
          // Configuration du mode édition si nécessaire
          if (this.edit && this.transfertCarte) {
            this.editForm();
          }
        },
        error: (error) => {
          console.error('Erreur lors du chargement des cartes carburant', error);
          this.toastr.error('Erreur lors du chargement des cartes carburant', 'Erreur');
        }
      });
  }

  /**
   * Initialise le formulaire
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      carteDebit: [null, [Validators.required]],
      carteCredit: [null, [Validators.required]],
      montant: [0, [Validators.required, Validators.min(1)]],
      date: [new Date(), [Validators.required]]
    });
  }

  /**
   * Remplit le formulaire avec les données du transfert en mode édition
   */
  editForm(): void {
    if (this.edit && this.transfertCarte) {
      try {
        const data = { ...this.transfertCarte };
        
        // Conversion de la date
        if (data['date']) {
          data['date'] = DateHelperService.fromJsonDate(data['date']);
        }
        
        // Récupération des UUIDs des cartes
        if (data['carteDebit'] && data['carteDebit']['uuid']) {
          this.carteDebitSelected = data['carteDebit']['uuid'];
          // data['carteDebit'] = this.carteDebitSelected;
        }
        
        if (data['carteCredit'] && data['carteCredit']['uuid']) {
          this.carteCreditSelected = data['carteCredit']['uuid'];
          // data['carteCredit'] = this.carteCreditSelected;
        }
        
        // Mise à jour du formulaire
        this.form.patchValue(data);
      } catch (error) {
        console.error('Erreur lors de l\'initialisation du formulaire d\'édition', error);
        this.toastr.error('Erreur lors de l\'initialisation du formulaire', 'Erreur');
      }
    }
  }

  /**
   * Affiche une confirmation avant de soumettre le formulaire
   */
  onConfirm(): void {
    this.submitted = true;
    
    if (this.form.valid) {
      Swal.fire({
        title: this.edit ? 'Modifier le transfert ?' : 'Confirmer le transfert ?',
        text: 'Cette action est irréversible',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Oui, confirmer',
        cancelButtonText: 'Annuler'
      }).then((result) => {
        if (result.isConfirmed) {
          this.onSubmit();
        }
      });
    } else {
      // Mise en évidence des champs invalides
      Object.keys(this.form.controls).forEach(key => {
        const control = this.form.get(key);
        if (control?.invalid) {
          control.markAsTouched();
        }
      });
      
      this.toastr.warning('Veuillez corriger les erreurs du formulaire', 'Formulaire invalide');
    }
  }

  /**
   * Soumet le formulaire
   */
  onSubmit(): void {
    this.loading = true;
    const data = this.form.value;
    const formData = new FormData();
    formData.append("data", JSON.stringify(data));
    
    this.transfertCarteService.add(formData)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: (res: any) => {
          if (res.status === 'success') {
            // Notification de succès
            this.toastr.success(
              this.edit ? 'Transfert modifié avec succès' : 'Transfert créé avec succès', 
              'Succès'
            );
            
            // Émission de l'événement approprié
            const eventAction = this.form.value.uuid ? 'TRANSFERT_UPDATED' : 'TRANSFERT_ADDED';
            this.emitter.emit({ action: eventAction, payload: res.data });
            
            // Fermeture de la modale
            this.activeModal.close(true);
          } else {
            this.toastr.warning(res.message || 'Une erreur est survenue', 'Attention');
          }
        },
        error: (error) => {
          console.error('Erreur lors de l\'enregistrement du transfert', error);
          this.toastr.error(
            'Erreur lors de l\'enregistrement du transfert', 
            'Erreur'
          );
        }
      });
  }

  /**
   * Ferme la modale
   */
  close(): void {
    this.form.reset();
    this.activeModal.close(false);
  }

  /**
   * Accès rapide aux contrôles du formulaire
   * Utilisation de la notation par crochets dans le template pour éviter les erreurs de lint
   * Exemple: f['montant'].errors['required']
   */
  get f() { return this.form.controls; }
}
