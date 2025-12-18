import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AgentService } from '@core/services/rh/agent.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GestionFichierService } from '@core/services/gestion-fichier/gestion-fichier.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DualListComponent } from 'angular-dual-listbox';

@Component({
  selector: 'app-partage',
  templateUrl: './partage.component.html',
  styleUrls: ['./partage.component.scss']
})
export class PartageComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  isDirectory: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  file: any;
  key: string;
  display: string;
  filter = false;
  keepSorted = true;
  source: Array<any>;
  confirmed: Array<any> = [];
  userAdd = '';
  disabled = false;
  sourceLeft = true;
  private DEFAULT_FORMAT = {
    add: 'Ajouter',
    remove: 'Supprimer',
    all: 'Tout selectionner',
    none: 'Annuler',
    direction:
    DualListComponent.LTR,
    draggable: true
  };
  format: any = this.DEFAULT_FORMAT;
  private sourceStations: Array<any>;
  private confirmedStations: Array<any>;
  private stations: Array<any> = [];
  dataShared: any;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private managerService: GestionFichierService,
    private agentService: AgentService
  ) {
    this.edit = this.managerService.edit;
    this.file = this.managerService.getFileItem();
    this.dataShared = this.managerService.getFileItemShare();
    // this.title = (!this.edit) ? 'Ajouter un grade' : 'Modifier le grade ' + this.grade.libelle;
    this.title = (!this.isDirectory) ? 'Partage de Fichier' : 'Partage de Dossier' ;
    this.newForm();
  }

  ngOnInit() {
    // this.agentService.getList().subscribe(res => {
    //   if(res){
    //     res.forEach(item => {
    //       this.stations.push({
    //         key: item.id,
    //         station: item.nom,
    //         state: item.uuid
    //       })
    //     });
    //     this.editForm()
    //     this.doReset();
    //   }
    // })
  }

  editForm() {
    if (this.edit) {
      // const data = {...this.absenceMotifSerice.getAbsenceMotif()};
      // this.form.patchValue(data);
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      users: this.formBuild.array([]),
    });
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  private useStations() {
    this.key = 'key';
    this.display = 'station';
    this.keepSorted = true;
    this.source = this.sourceStations;
    this.confirmed = this.confirmedStations;
  }
  doReset() {
    this.sourceStations = JSON.parse(JSON.stringify(this.stations));
    this.confirmedStations = new Array<any>();
    if(this.edit){
      // if(this.roleRow.length > 0){
      //   this.roleRow.forEach(item => {
      //     this.stations.forEach((key, i) => {
      //       if(item.id === key.key){ this.confirmedStations.push(this.stations[i]); }
      //     })
      //     this.roles.controls.push(
      //       this.formBuild.group({
      //         uuid: [item.uuid],
      //         libelle: [item.nom],
      //       })
      //     );
      //   })
      // }
    }
    this.useStations();
  }

  setData(){
    this.users.controls = [];
    this.confirmed.forEach((item) =>{
      this.users.controls.push(
        this.formBuild.group({
          uuid: [item.state],
        })
      );
    })
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const data = {
        item: this.dataShared,
        users: form.users
      }
      const dataShared = this.uploadService.onSaveFormData(data);
      this.managerService.shareFolderFile(dataShared).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('share')
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
          } else  {
          }
        },
        error => {
        });
    } else {
      return;
    }
  }

  filterBtn() { return (this.filter ? 'Hide Filter' : 'Show Filter'); }
  doDisable() { this.disabled = !this.disabled; }
  disableBtn() { return (this.disabled ? 'Enable' : 'Disabled'); }
  swapDirection() {
    this.sourceLeft = !this.sourceLeft;
    this.format.direction = this.sourceLeft ? DualListComponent.LTR : DualListComponent.RTL;
  }
  get f() { return this.form.controls; }
  get users() { return this.form.get('users') as FormArray; }
}
