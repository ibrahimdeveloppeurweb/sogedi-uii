import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { Reparation } from '@core/models/parc-auto/reparation';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { AgentService } from '@core/services/rh/agent.service';
import { Agent } from '@core/models/rh/agent';
import { ReparationService } from '@core/services/parc-auto/reparation.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { EmitterService } from '@core/services/extra/emitter.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { DateHelperService } from '@core/helpers/date-helper.service';

@Component({
  selector: 'app-reparation-add',
  templateUrl: './reparation-add.component.html',
  styleUrl: './reparation-add.component.scss'
})
export class ReparationAddComponent implements OnInit {
  user: any;
  loading: boolean = false;
  modalRefData: any;
  agentSelected: any;
  title: string = '';
  reparation: Reparation;
  agent: Agent;
  form!: UntypedFormGroup;
  edit: boolean = false;
  submitted: boolean = false;
  vehiculeSelected: any;
  // required = Globals.required;
  vehicules: Vehicule[] = [];
  categorieSelected: any;
  parcSelected: any;
  demandeurSelected: any;
  missionSelected: any
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  etatContrat: any;
  token: any
  validation = GlobalComponent.validation;

  demandeurRow = [
    { label: 'Moi-même', value: 'LUI-MEME' },
    { label: 'Autre agent', value: 'AUTRE' },
  ];
  typesDemande = [
    { 'label': 'Réparation', 'value': 'REPARATION' },
    { 'label': 'Maintenance', 'value': 'MAINTENANCE' }
  ]
  typesGravite = [
    { 'label': 'Moins grave', 'value': 'MOINS_GRAVE' },
    { 'label': 'Grave', 'value': 'GRAVE' },
    { 'label': 'Très Grave', 'value': 'TRES_GRAVE' }
  ]
  typesPriorite = [
    { 'label': 'Moins urgent', 'value': 'MOINS_URGENT' },
    { 'label': 'Urgent', 'value': 'URGENT' },
    { 'label': 'Très urgent', 'value': 'TRES_URGENT' }
  ]

  constructor(
    // private auth: AuthService,
    public activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    // private chauffeurService : ChauffeurService,
    private vehiculeService: VehiculeService,
    private reparationService: ReparationService,
    private uploadService: FolderUploadService,
    private agentService: AgentService,
    private localeService: BsLocaleService
  ) {
    this.localeService.use('fr');
    this.edit = this.reparationService.edit;
    this.reparation = this.reparationService.getReparation();
    this.title = (!this.edit) ? 'Ajouter une demande d\'intervention' : 'Modifier la demande: ' + this.reparation.code;
    this.newForm();
  }

  ngOnInit(): void {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      agent: [null],
      demande: [null, [Validators.required]],
      gravite: [null, [Validators.required]],
      priorite: [null, [Validators.required]],
      categorie: [null, [Validators.required]],
      date: [null, [Validators.required]],
      parc: [null],
      vehicule: [null, [Validators.required]],
      libelleVehicule: [null],
      demandeur: [null, [Validators.required]],
      mission: [null],
      description: [null]
    });
    if (this.edit) {
      this.editForm();
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      agent: [null],
      demande: [null, [Validators.required]],
      gravite: [null, [Validators.required]],
      priorite: [null, [Validators.required]],
      categorie: [null, [Validators.required]],
      date: [null, [Validators.required]],
      parc: [null],
      vehicule: [null, [Validators.required]],
      libelleVehicule: [null],
      demandeur: [null, [Validators.required]],
      mission: [null],
      description: [null]
    });
  }

  editForm() {
    if (this.edit && this.reparation) {
      const data = { ...this.reparation };

      console.log('data',data)
      // Adapter ici selon le format de vos données
      this.categorieSelected = data.categorie;
      this.demandeurSelected = data.demandeur;
      this.missionSelected = data.mission;
      this.parcSelected = data.vehicule?.parc;
      if (data.date) data.date = DateHelperService.fromJsonDate(data.date);    
      this.vehiculeSelected = data.vehicule?.immatriculation ? data.vehicule.immatriculation + ' / ' + data.vehicule.detail : '';
      this.form.patchValue({
        ...data,
        categorie: data.categorie?.uuid,
        demandeur: data.demandeur?.nom,
        mission: data.mission?.uuid || null,
        parc: data.vehicule?.parc?.uuid,
        vehicule: data.vehicule?.uuid,
        libelleVehicule: this.vehiculeSelected
      });
      // Charger les véhicules du parc sélectionné
      if (this.parcSelected?.uuid) {
        this.vehiculeService.index(this.parcSelected.uuid).subscribe((res) => this.vehicules = res);
      }
      // Charger les fichiers si besoin
      this.filesContent = this.uploadService.onLoadFiles(this.reparation.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.reparationService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            // this.modal.dismiss();
            this.loading = false;
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'REPARATION_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'REPARATION_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  setCategorieUuid(uuid: string) {
    if (uuid) {
      this.f['categorie'].setValue(uuid);
    } else {
      this.f['categorie'].setValue(null);
    }
  }

  onDemandeur() {
    if (this.form.value.demandeur == 'LUI-MEME') {
      if (this.user && this.user.agent) {
        this.f['agent'].setValue(this.user.agent);
        this.agentService.show(this.user.agent).subscribe(res => { if (res) { this.agent = res; } });
      } else {
        this.f['agent'].setValue(null);
      }
    } else {
      this.demandeurSelected = null;
      this.f['agent'].setValue(null);
    }
  }

  setDemandeurUuid(uuid: string) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.onLoadDemandeur(uuid);
    } else {
      this.f['agent'].setValue(null);
    }
  }

  loadVehiculeAgent(uuid) {
    // this.vehiculeService.getList(null,uuid,uuid).subscribe((res: any) => {
    //   if (res) {
    //     this.vehicules.push(res.data.vehicule);
    //   }
    // });
  }

  onLoadDemandeur(uuid: string) {
    this.etatContrat = true;
    this.agentService.show(uuid).subscribe((res: any) => {
      if (res) {
        if (res.contrat) {
          this.f['agent'].setValue(uuid);
        } else {
          this.etatContrat = false;
          this.demandeurSelected = null;
          this.f['agent'].setValue(null);
        }
      }
    });
  }
  setMissionUuid(uuid: string) {
    if (uuid) {
      this.f['mission'].setValue(uuid);
    } else {
      this.f['mission'].setValue(null);
    }
  }
  setParcUuid(uuid: string) {
    this.vehicules = [];
    this.f['vehicule'].setValue(null);
    if (uuid) {
      this.f['parc'].setValue(uuid);
      this.vehiculeService.index(uuid).subscribe((res) => this.vehicules = res);
    } else {
      this.f['parc'].setValue(null);
    }
  }
  close() {
    this.form.reset();
    this.activeModal.dismiss('Cancel');
  }
  get f() { return this.form.controls; }
}
