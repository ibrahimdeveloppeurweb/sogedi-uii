import { Component, OnDestroy, OnInit, Input } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Approvisionnement } from '@core/models/parc-auto/approvisionnement';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ApprovisionnementService } from '@core/services/parc-auto/approvisionnemnt.service';
import { Facture } from '@core/models/sapmod/facture';
import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Mission } from '@core/models/rh/mission';
import { MissionService } from '@core/services/rh/mission.service';
import { CarteCarburantService } from '@core/services/parc-auto/carte-carburant.service';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: "app-approvisionner-mission",
  templateUrl: "./approvisionner-mission.component.html",
  styleUrls: ["./approvisionner-mission.component.scss"]
})
export class ApprovisionnerMissionComponent implements OnInit, OnDestroy {
  @Input() modalRefData: any;
  
  title: string = '';
  form: UntypedFormGroup;
  carteForm: UntypedFormGroup;
  carteSelected: string | null = null;
  factureSelected: string | null = null;
  fournisseurs: Fournisseur[] = [];
  fournisseurSelected: string | null = null;
  serviceSelected: string | null = null;
  responsableSelected: string | null = null;
  edit: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  validator = GlobalComponent.validation;
  approvisionnement: Approvisionnement | null = null;
  factureList: Facture[] = [];
  carteList: CarteCarburant[] = [];
  transfertCarteList: CarteCarburant[] = [];
  montantFacture: number = 0;
  totalCartes: number = 0;
  dtOptions: any = {};

  mission: Mission;

  carteDebitSelected: string | null = null;
  carteCreditSelected: string | null = null;
  
  // Subject pour gérer les souscriptions
  private destroy$ = new Subject<void>();

  typeResponsable = [
    { label: 'AGENT', value: 'AGENT' },
    { label: 'SERVICE', value: 'SERVICE' }
  ];

  methodes = [
    { label: 'RECHARGEMENT', value: 'RECHARGEMENT' },
    { label: 'TRANSFERT CARTE A CARTE', value: 'TRANSFERT' }
  ];

  constructor(
    public activeModal: NgbActiveModal,
    private formBuild: UntypedFormBuilder,
    private emitter: EmitterService,
    private missionService: MissionService,
    private uploadService: FolderUploadService,
    private approvisionnementService: ApprovisionnementService,
    private carteCarburantService: CarteCarburantService,
    private toastr: ToastrService
  ) {
    this.newForm();
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.approvisionnement = this.modalRefData?.approvisionnement;
    this.mission = this.modalRefData?.mission || this.missionService.getMission();
    
    if (this.edit && this.approvisionnement) {
      this.title = 'Modifier l\'approvisionnement ' + (this.approvisionnement.code || '');
    } else {
      this.title = 'Ajouter un approvisionnement';
    }
    
    this.loadTransfertCartes();
  }
  
  /**
   * Nettoyage à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  /**
   * Charge la liste des cartes pour transfert
   */
  loadTransfertCartes(): void {
    this.loading = true;
    this.carteCarburantService.index(null, null, true)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (data) => {
          this.transfertCarteList = data;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des cartes', error);
          this.toastr.error('Erreur lors du chargement des cartes', 'Erreur');
        }
      });
  }

  /**
   * Initialise le formulaire d'ajout
   */
  newForm(): void {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      carte: [null, this.edit ? null : Validators.required],
      methode: ['RECHARGEMENT'],
      carteDebit: [null],
      carteCredit: [null],
      typeResponsable: ['SERVICE'],
      // montant: [this.roundToNearest(this.mission.note.montantCarburation, 10), [Validators.required, Validators.min(1)]],
      montant: [
        this.mission && this.mission.note && this.mission.note.montantCarburation
          ? this.roundToNearest(this.mission.note.montantCarburation, 10)
          : null,
        [Validators.required, Validators.min(1)]
      ],
      // mission: [this.mission.uuid]
      mission: [this.mission?.uuid || null]
    });
  }
  
  /**
   * Soumet le formulaire
   */
  onSubmit(): void {
    this.submitted = true;
    if (this.form.valid) {
      this.loading = true;
      const data = this.form.value;
      const formData = new FormData();
      formData.append("data", JSON.stringify(data));
      
      this.approvisionnementService.approvisionnerMission(formData)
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
              this.toastr.success('Approvisionnement effectué avec succès', 'Succès');
              this.activeModal.close(true);
              this.emitter.emit({ action: 'APPROVISIONNEMENT_MISSION', payload: res.data });
            } else {
              this.toastr.warning('Opération terminée avec des avertissements', 'Attention');
            }
          },
          error: (error) => {
            console.error('Erreur lors de l\'approvisionnement', error);
            this.toastr.error(error.message || 'Erreur lors de l\'approvisionnement', 'Erreur');
          }
        });
    } else {
      this.toastr.warning('Veuillez corriger les erreurs du formulaire', 'Formulaire invalide');
      return;
    }
  }

  /**
   * Charge les cartes associées à un service
   * @param uuid UUID du service
   */
  setServiceUuid(uuid: string | null): void {
    if (uuid) {
      this.loading = true;
      this.carteCarburantService.index(null, uuid)
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => this.loading = false)
        )
        .subscribe({
          next: (res) => {
            this.carteList = res;
          },
          error: (error) => {
            console.error('Erreur lors du chargement des cartes', error);
            this.toastr.error('Erreur lors du chargement des cartes', 'Erreur');
            this.carteList = [];
          }
        });
    } else {
      this.carteList = [];
    }
  }
  
  /**
   * Charge les cartes associées à un agent
   * @param uuid UUID de l'agent
   */
  setAgentUuid(uuid: string | null): void {
    if (uuid) {
      this.loading = true;
      this.carteCarburantService.index(uuid)
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => this.loading = false)
        )
        .subscribe({
          next: (res) => {
            this.carteList = res;
          },
          error: (error) => {
            console.error('Erreur lors du chargement des cartes', error);
            this.toastr.error('Erreur lors du chargement des cartes', 'Erreur');
            this.carteList = [];
          }
        });
    } else {
      this.carteList = [];
    }
  }

  /**
   * Arrondit un nombre au plus proche multiple
   * @param number Nombre à arrondir
   * @param nearest Multiple le plus proche
   * @returns Nombre arrondi
   */
  roundToNearest(number: number, nearest: number): number {
    return Math.round(number / nearest) * nearest;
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
