import { Agent } from '@core/models/rh/agent';
import { Component, Input, OnInit } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AgentService } from '@core/services/rh/agent.service';
import {  FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';

@Component({
  selector: 'app-chauffeur-add',
  templateUrl: './chauffeur-add.component.html',
  styleUrl: './chauffeur-add.component.scss'
})
export class ChauffeurAddComponent implements OnInit {

  submit: boolean = false;
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;
  
  loading:  boolean = false;
  submitted: boolean = false;
  stepInformation: boolean = false ;

  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;

  prefix:string='+225';
  mask:string=' 00 00 00 00 00';
  title:  string = 'Ajouter un chauffeur';
  form: FormGroup;
  agent: Agent;
  contact: string = ''
  matricule: string = ''
  
  files: any[] = [];
  inFiles: any[] = [];  
  agents: Agent[] = [];
  chauffeur:Chauffeur; 

  etatContrat: any;
  agentSelected: any;
  typeListPermis: any;
  vehiculeSelected: any;
  selectTypePermis: any;
  
  piecesJustificatives = [    
    {label: 'Permis de conduire'},
  ]
  typePermisRow = [
    {label: 'A', value: 'A'},
    {label: 'B', value: 'B'},
    {label: 'C', value: 'C'},
    {label: 'D', value: 'D'},
    {label: 'E', value: 'E'},
    {label: 'F', value: 'F'},
    {label: 'G', value: 'G'},
  ];
  disponibiliteRow = [
    {label: 'DISPONIBLE', value: 'DISPONIBLE'}
  ];
  filesContent: {
  files: any[]; 
  inFiles: any[]; };

  constructor(
    private modal:NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService:AgentService,
    private localeService: BsLocaleService,
    private vehiculeService: VehiculeService,
    private chauffeurService:ChauffeurService,
    private uploadService: FolderUploadService,
  ){
    this.localeService.use('fr');

  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      permis: [null, [Validators.required]],
      validitePermis: [null, [Validators.required]],
      typePermis: [null, [Validators.required]],
      agent: [null, [Validators.required]],
      vehicule: [null],
      disponibilite: [null],
      motif: [null],
      
      
    });
  }

  ngOnInit(){
    this.newForm();
    this.edit = this.modalRefData?.edit;
      this.chauffeur = this.modalRefData?.chauffeur;
      if (this.edit && this.chauffeur && this.chauffeur.uuid) {
        this.title = `Modifier le chauffeur: ${this.chauffeur.agent?.nom}`;
        this.editForm(); 
      
      }

  }
  editForm() {
    if (this.edit) {
      const data = { ...this.chauffeur };
      
      data.validitePermis = DateHelperService.getFormatFrenchDateTime(data.validitePermis);

      // 👇 D'abord assigner les valeurs
      this.agentSelected = data.agent;
      this.vehiculeSelected = data.vehicule;
      this.contact = data.agent?.contact;
      this.matricule = data.agent?.matricule;
      this.typeListPermis = data.typePermis;

      // 👇 Puis patcher le formulaire
      this.form.patchValue(data);
      this.f['typePermis'].setValue(data.typePermis);
      this.f['agent'].setValue(data.agent?.uuid);
      this.f['validitePermis'].setValue(data.validitePermis);
      this.f['permis'].setValue(data.permis);
      this.f['vehicule'].setValue(data.vehicule ? data.vehicule.uuid : null);

      // 👇 Puis charger les fichiers
      this.filesContent = this.uploadService.onLoadFiles(data.folder);
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }


  setAgentUuid(uuid) {
    this.matricule = ''
    this.contact = ''
    if (uuid) {      
      this.onLoadAgent(uuid);
    } else {
      this.agent = null
      this.f['agent'].setValue(null)
    }
  }  
  onLoadAgent(uuid) {   
    this.etatContrat = true
    if(!this.agent){
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
           if (res.contrat) {
            this.f['agent'].setValue(uuid);
            this.matricule = res.matricule
            this.contact = res.contact
            this.agent = res.data; 
             return this.agent = res;
           } else {
             this.etatContrat = false
            this.matricule = ''
            this.contact = ''
            this.agentSelected = null;
            this.f['agent'].setValue(null);         
           }
          }
      });
    }
  }
  setImmatriculationUuid(uuid) {    
    if (uuid) {
      this.f['vehicule'].setValue(uuid)
      this.onLoadVehicule(uuid);
    } else {
      this.f['vehicule'].setValue(null)
      this.vehiculeSelected = null
    }
  }
  onLoadVehicule(uuid) {
    this.vehiculeService.show(uuid).subscribe((res: any) => {
      if (res) { 
        this.vehiculeSelected = res.data;
        console.log(this.vehiculeSelected)
      }
    });
  }

  selectPermis(item) {
    if (item) {
      this.f['typePermis'].setValue(item)
    } else {
      this.f['typePermis'].setValue(null)
    }
  }
   onSubmit() {
    this.submitted = true;
    if (this.form.valid) {
      const data = this.form.value;  
      // data.typePermis =  data.typePermis.toString()      
      const files = this.uploadService.getDataFolderUpload()
      const form = this.uploadService.onSaveFormData(data, files, null);
      this.chauffeurService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('ferme');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'CHAUFFEUR_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'CHAUFFEUR_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
 get f() {
    return this.form.controls;
  }
}
