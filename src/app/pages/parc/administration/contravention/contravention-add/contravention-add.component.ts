// import { Component } from '@angular/core';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { Patente } from '@core/models/parc-auto/patente';
// import { GlobalComponent } from 'src/app/global-component';
// import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { DateHelperService } from '@core/helpers/date-helper.service';
// import { EmitterService } from '@core/services/extra/emitter.service';
// import { PatenteService } from '@core/services/parc-auto/patente.service';
// import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
// import { FournisseurService } from '@core/services/tiers/fournisseur.service';
// import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { FormArray, FormBuilder, FormGroup, UntypedFormGroup } from '@angular/forms';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Contravention } from '@core/models/parc-auto/contravention';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { ContraventionService } from '@core/services/parc-auto/contravention.service';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-contravention-add',
  templateUrl: './contravention-add.component.html',
  styleUrls: ['./contravention-add.component.scss']
})
export class ContraventionAddComponent {
  title: string = '';
  loading: boolean = false;
  isLoading: boolean = false;
  contravention: Contravention;
  contraventions: Array<Contravention> = [];
  validation = GlobalComponent.validation;
  vehicules: Array<Vehicule> = [];
  vehicule: Vehicule;
  form: FormGroup;
  chauffeurSelected: any;
  immatriculationSelected: any;
  parcSelected: any;
  selectTypePermis: any;
  edit: boolean = false;
  submit: boolean = false;
  chauffeurs: Chauffeur[] = [];  
  typeListPermis: any;
  chauffeur: Chauffeur;
  matricule: string = ''
  couleur: string = ''
  categorie: string = ''
  contact: string = ''
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  civilityRow = [];
  piecesJustificatives = [    
    {label: 'Fichier de l\'infraction'},
  ]
  disponibiliteRow = [
    {label: 'DISPONIBLE', value: 'DISPONIBLE'},
    {label: 'INDISPONIBLE', value: 'INDISPONIBLE'}
  ];

  constructor(    
    public activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private chauffeurService : ChauffeurService,
    private vehiculeService: VehiculeService,
    private localeService: BsLocaleService,
    private contraventionService: ContraventionService,
    private uploadService: FolderUploadService
  ) {
    this.localeService.use('fr');
    this.edit = this.contraventionService.edit;
    this.contravention = this.contraventionService.getContravention();
    this.title = (!this.edit) ? 'Ajouter un constat d\'infraction' : 'Modifier le constat d\'infraction ' + this.contravention.code;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      chauffeur: [null, [Validators.required]],
      infraction: [null, [Validators.required]],
      vitesse: [null],
      numero: [null, [Validators.required]],
      montant: [null, [Validators.required]],
      lieu: [null, [Validators.required]],
      date: [null, [Validators.required]],
      heure: [null, [Validators.required]],      
      vehicule: [null, [Validators.required]],
    });
  }
  setChauffeurUuid(uuid) {
    this.matricule = ''
    this.contact = ''
    if (uuid) {      
      this.f['chauffeur'].setValue(uuid)
      this.onLoadChauffeur(uuid);
    } else {
      this.f['chauffeur'].setValue(null)
    }
  }

  selectPermis(item) {
    if (item) {
      this.f['typePermis'].setValue(item)
    } else {
      this.f['typePermis'].setValue(null)
    }
  }

  setImmatriculationUuid(uuid) {
    if (uuid) {
      this.f['vehicule'].setValue(uuid);
      this.vehiculeService.show(uuid).subscribe(res => {
        this.couleur = res.data.couleur
        this.categorie = res.data.categorie.libelle
       }, error => { });
    } else {
    }
  }

  onLoadChauffeur(uuid) {
    if(!this.chauffeur){
      this.chauffeurService.show(uuid).subscribe((res: any) => {
        if (res) {                 
          this.matricule = res.data.agent.matricule
          this.contact = res.data.agent.contact
          this.chauffeur = res.data;  }
      });
    }
  } 

  editForm() {
    if (this.edit) {
      const data = {...this.contraventionService.getContravention()};     
      data.date = DateHelperService.fromJsonDate(data.date);
      data.chauffeur = data.chauffeur;      
      this.vehiculeService.index().subscribe((res) => this.vehicules = res);
      this.contact = data.chauffeur.agent.contact;
      this.matricule = data.chauffeur.agent.matricule
      data.vehicule = data.vehicule
      this.chauffeurSelected = data.chauffeur     
      this.immatriculationSelected = data.vehicule   
      this.couleur = data.vehicule.couleur
      this.categorie = data.vehicule.categorie.libelle          
      this.form.patchValue(data);
      this.f['vehicule'].setValue(data.vehicule.uuid)
      this.f['lieu'].setValue(data.lieu)
      this.f['numero'].setValue(data.numero)
      this.f['montant'].setValue(data.montant)
      this.f['vitesse'].setValue(data.vitesse)
      this.f['chauffeur'].setValue(data.chauffeur.uuid)
      this.f['vehicule'].setValue(data.vehicule.uuid)
      this.f['date'].setValue(data.date)
      this.f['infraction'].setValue(data.infraction)
      this.filesContent = this.uploadService.onLoadFiles(data.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;  
      const files = this.uploadService.getDataFolderUpload()
      const form = this.uploadService.onSaveFormData(data, files, null);
      this.contraventionService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            // this.modal.dismiss();
            this.activeModal.close('ferme');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'CONTRAVENTION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'CONTRAVENTION_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  close() {
    this.form.reset()
    this.activeModal.dismiss('Cancel');
  }
  get f() {return this.form.controls;}
}
