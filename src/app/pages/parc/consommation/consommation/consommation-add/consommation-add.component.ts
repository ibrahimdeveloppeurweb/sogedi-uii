import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';

// Services
import { EmitterService } from '@core/services/extra/emitter.service';
import { ConsommationService } from '@core/services/parc-auto/consommation.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';

// Services à importer depuis les chemins corrects
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { DateHelperService } from '@core/helpers/date-helper.service';

// Modèles
import { Consommation } from '@core/models/parc-auto/consommation';
import { Vehicule } from '@core/models/parc-auto/vehicule';

@Component({
  selector: 'app-consommation-add',
  templateUrl: './consommation-add.component.html',
  styleUrls: ['./consommation-add.component.scss']
})
export class ConsommationAddComponent implements OnInit, OnDestroy {

  // Propriétés du composant
  title: string = '';
  consommation: Consommation;
  form: UntypedFormGroup;
  edit: boolean = false;
  submit: boolean = false;
  vehicules: Vehicule[] = [];
  parcSelected: any;
  carteCarburantSelected: any;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  
  // Indicateur de chargement
  isLoading: boolean = false;
  
  // Messages de validation
  validator = {
    required: 'Ce champ est obligatoire',
    min: 'La valeur doit être supérieure à 0',
    invalid: 'Ce champ est invalide'
  };
  
  // Subject pour gérer les souscriptions
  private destroy$ = new Subject<void>();

  typesPaiement = [
    { label: 'ESPECE', value: 'ESPECE' },
    { label: 'CARTE', value: 'CARTE' }
  ];

  /**
   * Constructeur du composant
   */
  constructor(
    public modal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private emitter: EmitterService,
    private vehiculeService: VehiculeService,
    private consommationService: ConsommationService,
    private uploadService: FolderUploadService,
    private toastr: ToastrService
  ) {
    this.edit = this.consommationService.edit;
    this.consommation = this.consommationService.getConsommation();
    this.title = (!this.edit) ? 'Ajouter une consommation' : 'Modifier une consommation ' + this.consommation.code;
    this.initForm();
  }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.loadVehicules();
    this.editForm();
  }
  
  /**
   * Nettoyage des souscriptions à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Initialisation du formulaire
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      montant: [null, Validators.required],
      typePaiement: [null, Validators.required],
      station: [null, Validators.required],
      quantite: [null, Validators.required],
      kilometrage: [null, Validators.required],
      distance: [null],
      parc: [null],
      vehicule: [null, Validators.required],
      carteCarburant: [null],
      date: [null, Validators.required],
    });
  }
  /**
   * Remplit le formulaire avec les données existantes en mode édition
   */
  editForm(): void {
    if (this.edit) {
      this.isLoading = true;
      try {
        const data = { ...this.consommationService.getConsommation() };
        this.consommation = data;
        data.date = DateHelperService.fromJsonDate(data.date);
        this.carteCarburantSelected = data.carteCarburant;
        this.parcSelected = data.vehicule?.parc;
        
        // Chargement des véhicules associés au parc si le parc existe
        if (this.parcSelected?.uuid) {
          this.vehiculeService.index(this.parcSelected.uuid)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: (res) => {
                this.vehicules = res;
                this.isLoading = false;
              },
              error: (err) => {
                console.error('Erreur lors du chargement des véhicules', err);
                this.toastr.error('Erreur lors du chargement des véhicules', 'Erreur');
                this.isLoading = false;
              }
            });
        }
        
        // Préparation des données pour le formulaire
        data.vehicule = data.vehicule?.uuid;
        data.carteCarburant = data.carteCarburant === null ? null : data.carteCarburant?.uuid;
        
        // Mise à jour du formulaire
        this.form.patchValue(data);
        
        // Chargement des fichiers associés
        if (this.consommation?.folder) {
          try {
            this.filesContent = this.uploadService.onLoadFiles(this.consommation.folder);
            this.files = this.filesContent?.files || [];
            this.inFiles = this.filesContent?.inFiles || [];
          } catch (error) {
            console.error('Erreur lors du chargement des fichiers', error);
            this.toastr.warning('Certains fichiers n\'ont pas pu être chargés', 'Attention');
          }
        }
        
        if (!this.parcSelected?.uuid) {
          this.isLoading = false;
        }
      } catch (error) {
        console.error('Erreur lors de l\'initialisation du formulaire', error);
        this.toastr.error('Erreur lors de l\'initialisation du formulaire', 'Erreur');
        this.isLoading = false;
      }
    }
  }
  /**
   * Soumet le formulaire
   */
  onSubmit(): void {
    this.submit = true;
    if (this.form.valid) {
      this.isLoading = true;
      const data = this.form.value;
      
      if (this.edit) {
        this.consommationService.update(data)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (res: any) => {
              if (res.status === 'success') {
                this.toastr.success('Consommation modifiée avec succès', 'Succès');
                this.emitter.emit('consommation:update');
                this.modal.close();
              } else {
                this.toastr.warning(res.message || 'Une erreur est survenue', 'Attention');
              }
              this.isLoading = false;
            },
            error: (error) => {
              console.error('Erreur lors de la modification de la consommation', error);
              this.toastr.error('Erreur lors de la modification de la consommation', 'Erreur');
              this.isLoading = false;
            }
          });
      } else {
        this.consommationService.create(data)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (res: any) => {
              if (res.status === 'success') {
                this.toastr.success('Consommation ajoutée avec succès', 'Succès');
                this.emitter.emit('consommation:create');
                this.modal.close();
              } else {
                this.toastr.warning(res.message || 'Une erreur est survenue', 'Attention');
              }
              this.isLoading = false;
            },
            error: (error) => {
              console.error('Erreur lors de l\'ajout de la consommation', error);
              this.toastr.error('Erreur lors de l\'ajout de la consommation', 'Erreur');
              this.isLoading = false;
            }
          });
      }
    } else {
      this.toastr.warning('Veuillez remplir correctement tous les champs obligatoires', 'Formulaire invalide');
    }
  }
  
  /**
   * Définit l'UUID de la carte carburant
   * @param uuid UUID de la carte carburant
   */
  setCarteCarburantUuid(uuid: string): void {
    if (uuid) {
      this.form.patchValue({ carteCarburant: uuid });
    }
  }
  
  /**
   * Définit l'UUID du parc
   * @param uuid UUID du parc
   */
  setParcUuid(uuid: string): void {
    if (uuid) {
      this.form.patchValue({ parc: uuid });
    }
  }
  
  /**
   * Récupère la liste des véhicules
   */
  loadVehicules(): void {
    this.isLoading = true;
    this.vehiculeService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: any) => {
          this.vehicules = res.data;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des véhicules', error);
          this.toastr.error('Erreur lors du chargement des véhicules', 'Erreur');
          this.isLoading = false;
        }
      });
  }
  
  /**
   * Ferme la fenêtre modale
   */
  onClose(): void {
    if (!this.isLoading) {
      this.form.reset();
      this.modal.close('ferme');
    }
  }
  
  /**
   * Accès rapide aux contrôles du formulaire
   */
  get f() { 
    return this.form.controls; 
  }
}
