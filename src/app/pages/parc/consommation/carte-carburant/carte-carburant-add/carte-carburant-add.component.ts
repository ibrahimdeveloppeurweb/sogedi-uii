/**
 * Composant d'ajout et de modification de carte carburant
 */
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';

import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { CarteCarburantService } from '@core/services/parc-auto/carte-carburant.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-carte-carburant-add',
  templateUrl: './carte-carburant-add.component.html',
  styleUrls: ['./carte-carburant-add.component.scss']
})
export class CarteCarburantAddComponent implements OnInit, OnDestroy {
  @Input() modalRefData: any;

  /** Titre du formulaire */
  title: string = 'Carte Carburant';
  
  /** Carte carburant en cours d'édition */
  carteCarburant: CarteCarburant;
  
  /** Formulaire */
  form: UntypedFormGroup;
  
  /** Liste des fournisseurs */
  fournisseurs: Fournisseur[] = [];
  
  /** Mode édition */
  edit: boolean = false;
  
  /** Formulaire soumis */
  submitted: boolean = false;
  
  /** Indicateur de chargement */
  loading: boolean = false;
  
  /** Validateurs globaux */
  validators = GlobalComponent.validation;
  
  /** Configuration des toasts */
  toast = GlobalComponent.Toast;
  
  /** Fournisseur sélectionné */
  fournisseurSelected: any;
  
  /** Responsable sélectionné */
  responsableSelected: any;
  
  /** Zone sélectionnée */
  zoneSelected: any;
  
  /** Service sélectionné */
  serviceSelected: any;
  
  /** Projet sélectionné */
  projetSelected: any;
  
  /** Subject pour gérer les souscriptions */
  private destroy$ = new Subject<void>();

  /** Types de responsable disponibles */
  typeResponsable = [
    { label: 'AGENT', value: 'AGENT' },
    { label: 'SERVICE', value: 'SERVICE' },
    { label: 'PROJET', value: 'PROJET' },
    { label: 'ZONE', value: 'ZONE' },
  ];

  /**
   * Constructeur du composant
   */
  constructor(
    public activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private emitter: EmitterService,
    private fournisseurService: FournisseurService,
    private carteCarburantService: CarteCarburantService,
    private toastr: ToastrService,
    private uploadService: FolderUploadService
  ) {}
  

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.initForm();
    this.loadFournisseurs();
    
    this.edit = this.modalRefData?.edit;
    this.carteCarburant = this.modalRefData?.modele;

    if (this.edit && this.carteCarburant && this.carteCarburant.uuid) {
      this.title = `Modifier la carte carburant: ${this.carteCarburant.libelle}`;
      this.editForm();
    } else {
      this.title = "Ajouter une nouvelle carte carburant";
    }
  }
  
  /**
   * Nettoyage des souscriptions à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Initialise le formulaire
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      identifiant: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      montant: [null, [Validators.required]],
      fournisseur: [null, [Validators.required]],
      typeResponsable: [null],
      responsable: [null],
      description: [null]
    });
  }
  
  /**
   * Charge la liste des fournisseurs d'hydrocarbure
   */
  loadFournisseurs(): void {
    this.loading = true;
    this.fournisseurService.index('HYDROCARBURE')
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (fournisseurs) => {
          this.fournisseurs = fournisseurs;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des fournisseurs', error);
          this.toastr.error('Impossible de charger la liste des fournisseurs', 'Erreur');
        }
      });
  }
  /**
   * Remplit le formulaire avec les données de la carte carburant en édition
   */
  editForm(): void {
    if (this.edit && this.carteCarburant) {
      this.carteCarburantService.show(this.carteCarburant.uuid).subscribe((res: any) => {
        const data = res.data;
        
        // Sauvegarde des objets complets pour l'affichage
        this.fournisseurSelected = data.tiers;
        this.responsableSelected = data.responsable;
        this.zoneSelected = data.zone;
        this.serviceSelected = data.service;
        this.projetSelected = data.projet;
        
        // Préparation des données pour le formulaire
        const formData: any = {
          ...data,
          fournisseur: data.tiers?.uuid || null,
          responsable: data.responsable?.uuid || null,
          zone: data.zone?.uuid || null,
          service: data.service?.uuid || null,
          projet: data.projet?.uuid || null
        };
        
        // Mise à jour du formulaire
        this.form.patchValue(formData);
      });
    }
  }
  /**
   * Confirmation avant soumission du formulaire
   */
  onConfirm(): void {
    this.submitted = true;
    if(this.form.invalid) {
      return;
    }

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-primary ms-2", cancelButton: "btn btn-danger" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Enregistrement",
      text: "Voulez-vous effectuer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-save-3-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.onSubmit();
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  /**
   * Soumet le formulaire
   */
  onSubmit(): void {
    this.loading = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      
      this.carteCarburantService.add(form)
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => {
            this.loading = false;
            this.emitter.stopLoading();
          })
        )
        .subscribe({
          next: (response) => {
            if (response.status === 'success') {
              // Émission de l'événement approprié
              const eventAction = data.uuid ? 'CARTE_CARBURANT_UPDATED' : 'CARTE_CARBURANT_ADD';
              this.emitter.emit({ action: eventAction, payload: response.data });
              
              // Fermeture de la modale avec succès
              this.activeModal.close('Success');
            } else {
              this.toastr.error('Une erreur est survenue', 'Erreur');
            }
          },
          error: (error) => {
            console.error('Erreur lors de l\'enregistrement', error);
            this.toastr.error('Erreur lors de l\'enregistrement', 'Erreur');
            this.submitted = false;
          }
        });
    } else {
      return;
    }
  }
  /**
   * Définit l'UUID du fournisseur dans le formulaire
   * @param uuid UUID du fournisseur
   */
  setFournisseurUuid(uuid: string | null): void {
    this.f['fournisseur'].setValue(uuid);
  }
  
  /**
   * Définit l'UUID du responsable dans le formulaire
   * @param uuid UUID du responsable
   */
  setResponsableUuid(uuid: string | null): void {
    this.f['responsable'].setValue(uuid);
  }

  /**
   * Ferme la modale sans enregistrer
   */
  close(): void {
    this.activeModal.close('Close');
  }
  
  /**
   * Accès rapide aux contrôles du formulaire
   */
  get f() { 
    return this.form.controls; 
  }
}
