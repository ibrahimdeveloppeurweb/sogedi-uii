import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Approvisionnement } from '@core/models/tresorerie/approvisionnement';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ApprovisionnementService } from '@core/services/tresorerie/approvisionnement.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
import { JourneeService } from '@core/services/tresorerie/journee.service';
import { Journee } from '@core/models/tresorerie/journee';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-approvisionnement-add',
  templateUrl: './approvisionnement-add.component.html',
  styleUrls: ['./approvisionnement-add.component.scss']
})
export class ApprovisionnementAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  journee: Journee;
  tresorerie: Tresorerie;
  tresoreries: Tresorerie [] = [];
  Emettrice: Tresorerie;
  validation = GlobalComponent.validation;
  loading: boolean = false;
  approvisionnement: Approvisionnement;
  listeTresoreries = [];
  selectedEmettrice: any
  selectedReceptrice: any

  modeRow = [
    { label: 'ESPECE', value: 'ESPECE' },
    { label: 'CHEQUE', value: 'CHEQUE' },
    { label: 'MOBILE MONEY', value: 'MOBILE_MONEY' },
    { label: 'VIREMENT', value: 'VIREMENT' }
  ];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private journeeService: JourneeService,
    private uploadService: FolderUploadService,
    private tresorerieService: TresorerieService,
    private approvisionnementService: ApprovisionnementService
  ) {
    this.edit = this.approvisionnementService.edit;
    this.journee = this.journeeService.getJournee();
    this.tresorerie = this.tresorerieService.getTresorerie();
    this.selectedEmettrice = this.tresorerie;
    // this.selectedReceptrice = this.getTresoreries();
    this.approvisionnement = this.approvisionnementService.getApprovisionnement();
    this.title = (!this.edit) ? 'Ajouter un approvisionnement' : "Modifier l'approvisionnement : " + this.approvisionnement.libelle;
    this.newForm();
  }

  ngOnInit() {
     this.getTresoreries();
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.approvisionnementService.getApprovisionnement() };
      this.form.patchValue(data);
    }
  }
  newForm() {

    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      journee: [this.journee.uuid, [Validators.required]],
      emettrice: [this.tresorerie.uuid, [Validators.required]],
      // receptrice: [null, [Validators.required]],
      mode: ['ESPECE', [Validators.required]],
      date: [null, [Validators.required]],
      montant: [0, [Validators.required]],
      motif: [null, [Validators.required]],
      source: [null],
      numero: [null]
    });
  }

  setEmettriceUuid(uuid) {
    console.log('uuid',uuid)
    if (uuid) {
      this.f['emettrice'].setValue(uuid)
    } else {
      this.f['emettrice'].setValue(null)
    }
  }
  

  
  setReceptriceUuid(uuid) {
    if (uuid) {
      const tresorerie = this.tresorerieService.getTresorerie();
      this.f['receptrice'].setValue(tresorerie ? tresorerie.uuid : null);
    } else {
      this.f['receptrice'].setValue(null);
    }
  }

  
  loadRecepteur(uuid) {
    if (uuid) {
      this.tresorerieService.show(uuid).subscribe(res => {
        this['Emettrice'] = res
      })
      console.log("res data:", this['Emettrice'])
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.approvisionnementService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'APPRO_UPDATE', payload: res.data });
            } else {
              this.form.reset()
              this.emitter.emit({ action: 'APPRO_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  getTresoreries() {
    this.tresoreries=[];
    this.tresorerieService.index().subscribe(res =>{
      if(res) {
        this.tresoreries = res;
        console.log(this.tresoreries)
      } 
    }, error => { });
    // this.tresorerieService.index().subscribe(res => { 
    //   this.tresorerie = res; 
    //   for (const key in this.tresorerie) {
    //     this.listeTresoreries.push({
    //       key: this.tresoreries[key].id,
    //       value: this.tresoreries[key].libelle
    //     });
    //   }
    // }, error => { });
  }

  get f() { return this.form.controls; }
}
