import { Component, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Vidange } from '@core/models/parc-auto/vidange';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { VidangeService } from '@core/services/parc-auto/vidange.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-vidange-add',
  templateUrl: './vidange-add.component.html',
  styleUrls: ['./vidange-add.component.scss']
})
export class VidangeAddComponent implements OnInit {
  loading: boolean = false;
  modalRefData: any;
  title: string = "Ajouter une vidange";
  vidange!: Vidange;
  form!: UntypedFormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  vehicules: Vehicule[] = [];
  parcSelected: any;
  factureSelected: any;
  isLoading: boolean = false;
  files: any[] = [];
  inFiles: any[] = [];
  // files: any[] = [];
  // inFiles: any[] = [];
  filesContent: any;
  // fileContent: any;
  vehiculeSelected: any;
  validation = GlobalComponent.validation;

  constructor(
    private activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private vehiculeService: VehiculeService,
    private vidangeService: VidangeService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.vidangeService.edit;
    this.vidange = this.vidangeService.getVidange();
    // this.title = (!this.edit) ? 'Ajouter une vidange' : 'Modifier une vidange: ' + this.vidange.numero;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
    this.edit = this.modalRefData?.edit;
    if (this.edit) {
      this.title = this.vidange ? `Modifier une vidange: ${this.vidange.numero}` : "Ajouter une vidange";
      // this.title = (!this.edit) ? 'Ajouter une vidange' : 'Modifier une vidange: ' + this.vidange.numero;
      // this.editForm()
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null, [Validators.required]],
      date: [null, [Validators.required]],
      facture: [null],
      parc: [null],
      dateD: [null, [Validators.required]],
      vehicule: [null, [Validators.required]],
      kmDebut:[null, [Validators.required]],
      kmFin:[null, [Validators.required]],
      etat: [null, [Validators.required]],
      dateRen: [null],
      description: [null]
    });
  }
  editForm() {
    if (this.edit) {
      const data = { ...this.vidangeService.getVidange() };
      this.vidange = data;
      data.date = DateHelperService.fromJsonDate(data.date);
      data.dateRen = DateHelperService.fromJsonDate(data.dateRen);
      this.factureSelected = data.facture;
      this.parcSelected = data.vehicule.parc
      // @ts-ignore
      this.vehiculeSelected = data.vehicule;
      data.vehicule = data.vehicule.uuid;
      this.vehiculeService.index(this.parcSelected.uuid).subscribe((res) => this.vehicules = res);
      this.f['vehicule'].setValue(data.vehicule.uuid)
      
      data.facture = data.facture ? data.facture.uuid : null;
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(this.vidange.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.vidangeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            // this.modal.dismiss();
            this.loading = false;
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'VIDANGE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'VIDANGE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
 
  setImmatriculationUuid(uuid) {    
    if (uuid) {
      this.f['vehicule'].setValue(uuid)
      this.onLoadVehicule(uuid);
    } else {
      // this.f['vehicule'] = null;    
      this.f['vehicule'].setValue(null);    
      // this.vehiculeSelected = null
    }
  }

  onLoadVehicule(uuid) {
    this.vehiculeService.show(uuid).subscribe((res: any) => {
      if (res) { 
        this.vehiculeSelected = res.data;
      }
    });
  }

  setFactureUuid(uuid) {
    if (uuid) {
      this.f['facture'].setValue(uuid);
    } else {
      this.f['facture'].setValue(null);
    }
  }

  onClose() {
    // this.form.reset()
    // this.modal.close('ferme');
  }
  get f() { return this.form.controls; }

  close() {
    this.form.reset()
    this.activeModal.dismiss('Cancel');
  }
}
