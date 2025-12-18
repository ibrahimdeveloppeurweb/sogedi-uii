// approvisionnement-add.component.ts - VERSION MISE À JOUR

import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators, UntypedFormArray } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';
import Swal from 'sweetalert2';

// Services
import { ApprovisionnementService } from '@core/services/parc-auto/approvisionnemnt.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FactureService } from '@core/services/tiers/facture.service';
import { CarteCarburantService } from '@core/services/parc-auto/carte-carburant.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ToastrService } from 'ngx-toastr';

// Models
import { Approvisionnement } from '@core/models/parc-auto/approvisionnement';
import { Facture } from '@core/models/tiers/facture';
import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import { Fournisseur } from '@core/models/tiers/fournisseur';

// Utils
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-approvisionnement-add',
  templateUrl: './approvisionnement-add.component.html',
  styleUrls: ['./approvisionnement-add.component.scss']
})
export class ApprovisionnementAddComponent implements OnInit, OnDestroy {
  @Input() modalRefData: any;

  // Titre du formulaire
  title: string = '';
  
  // Formulaires
  form!: UntypedFormGroup;
  carteForm!: UntypedFormGroup;
  
  // Variables de sélection
  carteSelected: any;
  factureSelected: any;
  fournisseurSelected: any;
  
  // Listes de données
  fournisseurs: Fournisseur[] = [];
  factureList: Facture[] = [];
  carteList: CarteCarburant[] = [];
  
  // États du formulaire
  edit: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  
  // Valeurs calculées
  montantFacture: number = 0;
  totalCartes: number = 0;
  
  // Constantes
  validator = GlobalComponent.validation;
  
  // Données de l'approvisionnement
  approvisionnement!: Approvisionnement;
  
  // Subject pour gérer les souscriptions
  private destroy$ = new Subject<void>();

  /**
   * Constructeur du composant
   */
  constructor(
    private approvisionnementService: ApprovisionnementService,
    private fournisseurService: FournisseurService,
    private formBuilder: UntypedFormBuilder,
    public activeModal: NgbActiveModal,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private toastr: ToastrService
  ) {
    // Initialisation du Subject pour la gestion des souscriptions
    this.destroy$ = new Subject<void>();
    
    // Initialisation des formulaires
    this.initForms();
  }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.approvisionnement = this.modalRefData?.approvisionnement;
    
    if (this.edit && this.approvisionnement) {
      this.title = 'Modifier l\'approvisionnement ' + this.approvisionnement.code;
      this.editForm();
    } else {
      this.title = 'Ajouter un approvisionnement';
    }
    
    // Chargement des fournisseurs
    this.loadFournisseurs();
  }
  
  /**
   * Nettoyage des souscriptions à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  /**
   * Charge la liste des fournisseurs d'hydrocarbure
   */
  private loadFournisseurs(): void {
    this.loading = true;
    this.fournisseurService.index('HYDROCARBURE')
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (res) => {
          this.fournisseurs = res;
        },
        error: (err) => {
          console.error('Erreur lors du chargement des fournisseurs', err);
          this.toastr.error('Erreur lors du chargement des fournisseurs', 'Erreur');
        }
      });
  }
  
  /**
   * Initialise les formulaires
   */
  private initForms(): void {
    // Formulaire principal
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      description: [null],
      fournisseur: [null, [Validators.required]],
      facture: [null],
      factureSelect: [null, [Validators.required]],
      cartes: this.formBuilder.array([])
    });

    // Formulaire de carte
    this.carteForm = this.formBuilder.group({
      uuid: [null],
      id: [null],
      carte: [null],
      montant: [0]
    });
  }
  /**
   * Remplit le formulaire avec les données de l'approvisionnement en mode édition
   */
  editForm(): void {
    if (this.edit && this.approvisionnement) {
      // Récupération des données de l'approvisionnement
      const data = { ...this.approvisionnement };
      
      // Mise à jour des sélections
      this.fournisseurSelected = data.tiers;
      this.factureSelected = data.facture;
      
      // Préparation des données pour le formulaire
      const formData = {
        uuid: data.uuid,
        id: data.id,
        description: data.description,
        fournisseur: data.tiers?.uuid,
        facture: data.facture?.uuid || null,
        factureSelect: data.facture?.uuid || null
      };
      
      // Mise à jour du formulaire
      this.form.patchValue(formData);
      
      // Ajout des cartes au formulaire
      if (data.approCartes && Array.isArray(data.approCartes)) {
        data.approCartes.forEach((element) => {
          this.cartes.push(
            this.formBuilder.group({
              uuid: [element.uuid],
              id: [element.id],
              identifiant: [element.carteCarburant?.detail],
              solde: [element.carteCarburant?.solde],
              carte: [element.carteCarburant?.uuid],
              montant: [element.montant]
            })
          );
        });
        
        // Calcul du total des cartes
        this.getTotalCartes();
      }
    }
  }
  /**
   * Gère la sélection d'un fournisseur
   * @param uuid Identifiant du fournisseur sélectionné
   */
  setFournisseurUuid(uuid: string): void {
    if (uuid) {
      // Mise à jour du champ fournisseur dans le formulaire
      this.f['fournisseur'].setValue(uuid);
      
      // Chargement des factures et cartes associées au fournisseur
      this.loading = true;
      this.fournisseurService.show(uuid)
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => this.loading = false)
        )
        .subscribe({
          next: (res) => {
            this.factureList = res.factures || [];
            this.carteList = res.carteCarburants || [];
          },
          error: (err) => {
            console.error('Erreur lors du chargement des données du fournisseur', err);
            this.toastr.error('Erreur lors du chargement des données du fournisseur', 'Erreur');
          }
        });
    } else {
      // Réinitialisation du champ facture si aucun fournisseur n'est sélectionné
      this.f['facture'].setValue(null);
      this.factureList = [];
      this.carteList = [];
    }
  }

  /**
   * Gère la sélection d'une facture
   * @param event Facture sélectionnée
   */
  onFactureChange($event: any): void {
    this.factureSelected = $event;
    if (this.factureSelected) {
      this.f['facture'].setValue(this.factureSelected.uuid);
      this.montantFacture = this.factureSelected.solde || 0;
    }
  }
  
  /**
   * Gère la sélection d'une carte
   * @param event Carte sélectionnée
   */
  onCarteChange($event: any): void {
    this.carteSelected = $event;
  }
  
  /**
   * Calcule le total des montants des cartes
   */
  getTotalCartes(): void {
    let total = 0;
    if (this.cartes && this.cartes.controls) {
      this.cartes.controls.forEach(element => {
        total += Number(element.value.montant) || 0;
      });
    }
    this.totalCartes = total;
  }
  /**
   * Affiche une confirmation avant de soumettre le formulaire
   */
  onConfirm(): void {
    if (this.form.invalid) {
      this.submitted = true;
      this.toastr.warning('Veuillez corriger les erreurs dans le formulaire', 'Formulaire invalide');
      return;
    }
    
    // Message de confirmation adapté selon le mode (ajout ou édition)
    const message = this.edit 
      ? 'Voulez-vous vraiment modifier cet approvisionnement ?' 
      : 'Voulez-vous vraiment enregistrer cet approvisionnement ?';
    
    Swal.fire({
      title: 'Confirmation',
      text: message,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.onSubmit();
      }
    });
  }
  
  /**
   * Soumet le formulaire d'approvisionnement
   */
  onSubmit(): void {
    this.submitted = true;
    
    // Vérification de la validité du formulaire
    if (this.form.valid) {
      // Préparation des données
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      
      // Envoi des données au service
      this.loading = true;
      this.approvisionnementService.add(form)
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => {
            this.loading = false;
            this.emitter.stopLoading();
          })
        )
        .subscribe({
          next: (res) => {
            if (res.status === 'success') {
              // Notification de succès
              const message = this.edit ? 'Approvisionnement modifié avec succès' : 'Approvisionnement ajouté avec succès';
              this.toastr.success(message, 'Succès');
              
              // Fermeture de la modale
              this.activeModal.close(true);
              
              // Émission de l'événement approprié
              if (this.form.value.uuid) {
                this.emitter.emit({ action: 'APPROVISIONNEMENT_UPDATED', payload: res.data });
              } else {
                this.emitter.emit({ action: 'APPROVISIONNEMENT_ADD', payload: res.data });
              }
            } else {
              this.toastr.error('Une erreur est survenue lors de l\'enregistrement', 'Erreur');
            }
          },
          error: (err) => {
            console.error('Erreur lors de l\'enregistrement de l\'approvisionnement', err);
            this.toastr.error('Une erreur est survenue lors de l\'enregistrement', 'Erreur');
          }
        });
    }
  }

  /**
   * Ajoute ou met à jour une carte dans le formulaire
   */
  addCarte(): void {
    // Vérification de la validité du formulaire de carte
    if (this.carteForm.valid && this.carteSelected && this.carteForm.value.montant > 0) {
      // Vérification du solde de la facture si une facture est sélectionnée
      if (this.factureSelected && (this.montantFacture - this.carteForm.value.montant) < 0) {
        // Affichage d'un message d'avertissement si le montant dépasse le solde de la facture
        Swal.fire(
          'Attention !',
          'Le solde restant sur la facture est inférieure au montant à créditer !',
          'warning'
        );
        return;
      }
      
      // Mode édition d'une carte existante
      if (this.carteForm.value.uuid) {
        const index = this.cartes.controls.findIndex(
          (x) => x.value.uuid === this.carteForm.value.uuid
        );
        
        if (index !== -1) {
          // Mise à jour de la carte existante
          this.cartes.at(index).patchValue({
            uuid: this.carteForm.value.uuid,
            id: this.carteForm.value.id,
            identifiant: this.carteSelected.detail,
            solde: this.carteSelected.solde,
            carte: this.carteSelected.uuid,
            montant: this.carteForm.value.montant,
          });
        }
      } else {
        // Ajout d'une nouvelle carte
        this.cartes.push(
          this.formBuilder.group({
            uuid: [null],
            id: [null],
            index: [this.cartes.length + 1],
            libelle: [this.carteSelected.libelle],
            identifiant: [this.carteSelected.identifiant || this.carteSelected.detail],
            montant: [this.carteForm.value.montant],
            solde: [this.carteSelected.montant || this.carteSelected.solde],
            carte: [this.carteSelected.uuid, [Validators.required]]
          })
        );
        
        // Suppression de la carte ajoutée de la liste des cartes disponibles
        for (let i = 0; i < this.carteList.length; i++) {
          if (this.carteList[i].uuid === this.carteSelected.uuid) {
            this.carteList.splice(i, 1);
            break;
          }
        }
        
        // Réinitialisation du formulaire de carte
        this.carteForm.reset();
        this.carteSelected = null;
        
        // Désactivation du champ de sélection de facture après ajout d'une carte
        this.f['factureSelect'].disable();
      }
      
      // Recalcul du total des cartes
      this.getTotalCartes();
    }
  }

  /**
   * Permet d'éditer une carte existante
   * @param item Carte à éditer
   */
  editCarte(item: any): void {
    // Implémentation de l'édition de carte si nécessaire
    console.log('Édition de carte', item);
  }
  
  /**
   * Supprime une carte de la liste
   * @param item Carte à supprimer
   * @param i Index de la carte dans le tableau
   */
  onDeleteCarte(item: any, i: number): void {
    // Ajouter la carte supprimée à la liste des cartes disponibles si nécessaire
    // this.carteList = [...this.carteList, item];
    
    // Supprimer la carte du formulaire
    this.cartes.removeAt(i);
    
    // Recalculer le total
    this.getTotalCartes();
  }

  /**
   * Ferme la modale
   */
  close(): void {
    this.activeModal.close(false);
  }
  
  /**
   * Getter pour accéder aux contrôles du formulaire
   */
  get f() { return this.form.controls; }
  
  /**
   * Getter pour accéder au tableau de cartes
   */
  get cartes() { return this.form.get('cartes') as UntypedFormArray; }
}
