import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { EmitterService } from '@core/services/extra/emitter.service';
import { RapportVehicule } from '@core/models/parc-auto/rapport-vehicule';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { RapportVehiculeService } from '@core/services/parc-auto/rapport-vehcicule.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { MissionService } from '@core/services/rh/mission.service';

@Component({
  selector: 'app-controle-add',
  templateUrl: './controle-add.component.html',
  styleUrl: './controle-add.component.scss'
})
export class ControleAddComponent implements OnInit {
  
  title: string = 'Ajouter un rapport de contrôle';
    form: FormGroup;
    edit: boolean = false;
    loading:boolean = false;
    submit: boolean = false;
    validation = GlobalComponent.validation;
    @Input() modalRefData: any;
    RapportVehicule: RapportVehicule;
    lastIndex: any;
    lastMission: any;
    agentSelected: any;
    immatriculationSelected: any;
    missionSelected: any;

    controls = [
        {label: 'NIVEAU D\'HUILE MOTEUR', value: 'NIVEAU D\'HUILE MOTEUR'},
        {label: 'CRIK ET DEMONTE ROUE', value: 'CRIK ET DEMONTE ROUE'},
        {label: 'BALAIS D\'ESSUIE-GLACE', value: 'BALAIS D\'ESSUIE-GLACE'},
        {label: 'NIVEAU D\'HUILE DIRECTION', value: 'NIVEAU D\'HUILE DIRECTION'},
        {label: 'NIVEAU D\'HUILE DE FREIN', value: 'NIVEAU D\'HUILE DE FREIN'},
        {label: 'NIVEAU D\'HUILE D\'EMBRAYAGE', value: 'NIVEAU D\'HUILE D\'EMBRAYAGE'},
        {label: 'NIVEAU DEAU DE RADIATEUR', value: 'NIVEAU DEAU DE RADIATEUR'},
        {label: 'CARTE DE CARBURANT', value: 'CARTE DE CARBURANT'},
        {label: 'CARTE DE PEAGE', value: 'CARTE DE PEAGE'},
        {label: 'FICHE DE BORD', value: 'FICHE DE BORD'},
      ]
      pneumatiques = [
        {label: 'CONTROLE DES PNEUMATIQUES', value: 'CONTROLE DES PNEUMATIQUES'},
        {label: 'CONTROLE DES PHARES', value: 'CONTROLE DES PHARES'},
        {label: 'CONTROLE DES CLIGNOTANTS', value: 'CONTROLE DES CLIGNOTANTS'}
      ]
      etats = [
        {label: 'BON', value: 'BON'},
        {label: 'MAUVAIS', value: 'MAUVAIS'},
        {label: 'OUI', value: 'OUI'},
        {label: 'NON', value: 'NON'}
      ]
       lavages = [
        {label: 'OUI', value: 'OUI'},
        {label: 'NON', value: 'NON'}
      ]
      rapportRow= [
        {label: 'AVANT MISSION', value: 'AVANT MISSION'},
        {label: 'APRES MISSION', value: 'APRES MISSION'},
        {label: 'AVANT COURSE', value: 'AVANT COURSE'},
        {label: 'APRES COURSE', value: 'APRES COURSE'},
        {label: 'HEBDOMADAIRE', value: 'HEBDOMADAIRE'},
        {label: 'AUTRE', value: 'AUTRE'},
      ]
      niveaux= [
        {label: '1/4', value: '1/4'},
        {label: '2/4', value: '2/4'},
        {label: '3/4', value: '3/4'},
        {label: '4/4', value: '4/4'},
      ]
      disponibiliteRow = [
        {label: 'DISPONIBLE', value: 'DISPONIBLE'},
        {label: 'INDISPONIBLE', value: 'INDISPONIBLE'}
      ];
    
      constructor(
        public modal: NgbActiveModal,
        private formBuild: FormBuilder,
        private emitter: EmitterService,
        private missionService: MissionService,
        private vehiculeService: VehiculeService,
        private uploadService: FolderUploadService,
        private rapportVehiculeService: RapportVehiculeService
      ) {
        this.edit = this.rapportVehiculeService.edit;
        this.lastIndex = 0;
        this.lastMission = []
        this.RapportVehicule = this.rapportVehiculeService.getRapportVehicule();
        this.title = (!this.edit) ? 'Ajouter un rapport de contrôle' : 'Modifier un rapport de contrôle du véhicule';
        this.newForm();
        this.addOption()
      }
    
      ngOnInit(): void {
        this.editForm();
      }
    
      newForm() {
        this.form = this.formBuild.group({
          uuid: [null],
          id: [null],
          type: [null, [Validators.required]],
          dateD: [null, [Validators.required]],
          dateF: [null, [Validators.required]],
          objet: [null, [Validators.required]],
          agent: [null],
          mission: [null],
          indexR: [null],
          itineraire: [null],
          lavage: [null],
          observation: [null],
          index: [null],
          indexD: [null, [Validators.required]],
          distance: [null, [Validators.required]],
          nivCarburant: [null, [Validators.required]],
          immatriculation: [null, [Validators.required]],
          options: this.formBuild.array([]),
          pneus: this.formBuild.array([]),
        });
      }
      addOption() {
        this.controls.forEach((items) => {
          this.options.push(
            this.formBuild.group({
              id: [null],
              designation: [items.label],
              etat: [null, [Validators.required]],
              observation: [null]
            })
          )
        })
        this.pneumatiques.forEach((items) => {
          this.pneus.push(
            this.formBuild.group({
              id: [null],
              designation: [items.label],
              etat: [null, [Validators.required]],
              observation: [null]
            })
          )
        })
      }
      setAgentUuid(uuid) {
        if (uuid) {
          this.f['agent'].setValue(uuid)
        } else {
          this.f['agent'].setValue(null)
        }
      }
      setImmatriculationUuid(uuid) {
        if (uuid) {
          this.f['immatriculation'].setValue(uuid);
          this.vehiculeService.show(uuid).subscribe(res => {this.lastIndex = res.data
            this.f['index'].setValue(res.data.index)}, error => { });
        } else {
         this.f['immatriculation'].setValue(null);
         this.f['index'].setValue(null)
        }
      }
    setMissionUuid(uuid: string) {
      if (uuid) {
        this.f['mission']?.setValue(uuid);
        this.missionService.show(uuid).subscribe(res => {
            if (res!= null) {
              this.lastMission = res;
              console.log(this.lastMission);
              this.f['indexD']?.setValue(res);
            }
          });
      } else {
        this.f['mission']?.setValue(null);
        this.f['indexD']?.setValue(null);
      }
    }

      editForm() {
        if (this.edit) {
          const data = {...this.rapportVehiculeService.getRapportVehicule()};     
          data.dateD = DateHelperService.fromJsonDate(data.dateD);
          data.dateF = DateHelperService.fromJsonDate(data.dateF);
          this.immatriculationSelected = data.vehicule;
          data.immatriculation = data.vehicule ? data.vehicule.uuid : null;
          this.options.clear();
          this.pneus.clear();
          
          //@ts-ignore
          data.controles.forEach((element, index) => {
            const controleGroup = this.formBuild.group({
              uuid: [element.uuid],
              id: [element.id],
              designation: [element.designation],
              etat: [element.etat],
              observation: [element.observation]
            });

            if (index <= 9) {
              this.options.push(controleGroup);
            } else {
              this.pneus.push(controleGroup);
            }
          });
          this.form.patchValue(data);
        }
      }
      onSubmit() {
        this.submit = true;
        if (this.form.valid) {
          const form = this.form.value;
          const data = this.uploadService.onSaveFormData(form);
          this.rapportVehiculeService.add(data).subscribe(
            res => {
              if (res.status === 'success') {
                this.modal.dismiss();
                this.modal.close('ferme');
                this.emitter.emit({action: 'CONTROLE_ADD', payload: res.data});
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
      onReset() {
        this.form.reset()
        this.pneumatiques = []
        this.controls = []
        this.addOption()
      }
      get f() {return this.form.controls;}
      get options() { return this.form.get('options') as FormArray; }
      get pneus() { return this.form.get('pneus') as FormArray; }

}
