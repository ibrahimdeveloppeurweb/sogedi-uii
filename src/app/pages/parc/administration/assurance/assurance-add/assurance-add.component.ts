import Swal from 'sweetalert2';
import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { GlobalComponent } from 'src/app/global-component';
import { Assurance } from '@core/models/parc-auto/assurance';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { AssuranceService } from '@core/services/parc-auto/assurance.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-assurance-add',
  templateUrl: './assurance-add.component.html',
  styleUrl: './assurance-add.component.scss'
})
export class AssuranceAddComponent {
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;
  submit: boolean = false;
  loading:boolean = false;
  submitted: boolean = false;
    
  title: string = 'Ajouter une assurance';
  assurance: Assurance;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  
  filesContent: any;
  fileContent: any;
  factureSelected: any;
  vehiculeSelected: any;
  compagnieSelected: any;
  form: FormGroup;
  vehiculeForm: FormGroup

  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  vehiculeList: any[] = [];
  compagnies: Fournisseur [] = [];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private localeService: BsLocaleService,
    private vehiculeService: VehiculeService,
    private assuranceService: AssuranceService,
    private uploadService: FolderUploadService,
    private fournisseurService: FournisseurService
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.newForm();
    this.edit = this.modalRefData?.edit;
    this.fournisseurService.index('ASSURANCE').subscribe(res => { this.compagnies = res }, error => {});
      this.assurance = this.modalRefData?.assurance;
      if (this.edit && this.assurance && this.assurance.uuid) {
        this.title = `Modifier le assurance: ${this.assurance.code}`;
        this.editForm(); 
      
      }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      date: [null, [Validators.required]],
      compagnie: [null, [Validators.required]],
      facture: [null],
      police: [null, [Validators.required]],
      vehicules: this.formBuild.array([]),
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      etat: [null, [Validators.required]],
      dateRen: [null],
      description: [null],
      deleted: this.formBuild.array([]),
    });

    this.vehiculeForm = this.formBuild.group({
      uuid: [null],
      id: [null],
      attestation: [null],
      vehicule: [null],
      vehiculeSelect: [null]
    });
  }
  editForm() {
    if (this.edit) {
      const data = { ...this.assurance};
      this.assurance = data;
      data.date = DateHelperService.fromJsonDate(data.date);
      data.dateD = DateHelperService.fromJsonDate(data.dateD);
      data.dateF = DateHelperService.fromJsonDate(data.dateF);
      data.dateRen = DateHelperService.fromJsonDate(data.dateRen);
      this.compagnieSelected = data.compagnie;
      this.factureSelected = data.facture;
      //@ts-ignore
      data.compagnie = data.compagnie.uuid;
      data.facture = data.facture ? data.facture.uuid : null;
      this.form.patchValue(data);
      data.vehicules.forEach((element) => {
        this.vehicules.push(
          this.formBuild.group({
            uuid: [element.uuid],
            id: [element.id],
            index: [this.vehicules.length + 1],
            attestation: [element.attestation],
            vehicule: [element.vehicule.uuid, [Validators.required]],
            description: [element.vehicule.immatriculation + " " + element.vehicule.detail],
            detail: [element.vehicule.detail],
            immatriculation: [element.vehicule.immatriculation]
          })
        );
      });
      this.filesContent = this.uploadService.onLoadFiles(this.assurance.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }
  
  addVehicule() {   
    if (this.v['vehicule'].value) {
      this.vehicules.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.vehicules.length + 1],
          attestation: [this.vehiculeForm.value.attestation],
          vehicule: [this.vehiculeSelected.uuid, [Validators.required]],
          description: [this.vehiculeSelected.immatriculation + " " + this.vehiculeSelected.detail],
          detail: [this.vehiculeSelected.detail],
          immatriculation: [this.vehiculeSelected.immatriculation]
        })
      );
      for (var i = 0; i < this.vehiculeList.length; i++) {
        if (this.vehiculeList[i].uuid == this.vehiculeSelected.uuid) {
          this.vehiculeList.splice(i, 1);
        }
      }
      this.vehiculeList = [...this.vehiculeList]
      this.vehiculeForm.reset();
      this.vehiculeSelected = null;
    }
  }
  setImmatriculationUuid(uuid) {    
    if (uuid) {
      this.v['vehicule'].setValue(uuid)
      this.onLoadVehicule(uuid);
    } else {
      this.f['vehicule'] = null;    
      this.vehiculeSelected = null
    }
  }
  
  onDeleteVehicule(item, i) {
    this.vehiculeList = [...this.vehiculeList, item]
    this.vehicules.removeAt(i)
    this.deleted.push(
      this.formBuild.group({
        uuid: [item.uuid]
      }))
  }

  onLoadVehicule(uuid) {
    this.vehiculeService.show(uuid).subscribe((res: any) => {
      if (res) { 
        this.vehiculeSelected = res.data;
      }
    });
  }

  setCompagnieUuid(uuid) {
    if (uuid) {
      this.f['compagnie'].setValue(uuid);
    } else {
      this.f['compagnie'].setValue(null);
    }
  }

  setFactureUuid(uuid) {
    if (uuid) {
      this.f['facture'].setValue(uuid);
    } else {
      this.f['facture'].setValue(null);
    }
  }
  setParcUuid(uuid) {
    if (uuid) {
      this.vehiculeService.index(uuid).subscribe((res) => {
        this.vehiculeList = res
        for (let control of this.vehicules.controls) {
          this.vehiculeList = this.vehiculeList.filter(function (item) {
            return item.uuid != control.value.vehicule
          })
       }
      });

    } else {
    }
  }
   onSubmit() {
    if(this.vehicules.length == 0) {
      Swal.fire(
        'Attention !',
        'Veuillez ajouter des véhicules au tableau avant d\'enrregistrer',
        'warning'
      );
      return
     }
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files,null);
      this.assuranceService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.modal.dismiss();
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'ASSURANCE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'ASSURANCE_ADD', payload: res.data });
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
  get f() {return this.form.controls;}

  get v() { return this.vehiculeForm.controls; }
  get vehicules() { return this.form.get('vehicules') as FormArray; }
  get deleted() { return this.form.get('deleted') as FormArray; }

}
