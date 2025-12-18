import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, UntypedFormGroup, Validators} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {Subscription} from "rxjs";
import {EmitterService} from "@services/extra/emitter.service";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {BsLocaleService} from "ngx-bootstrap/datepicker";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {DevisQuantitatifService} from "@services/dmc/devis-quantitatif.service";
import Swal from "sweetalert2";
import {ModeleDqService} from "@services/dmc/modele-dq.service";

@Component({
  selector: 'app-dq-add',
  templateUrl: './dq-add.component.html',
  styleUrls: ['./dq-add.component.scss']
})
export class DqAddComponent implements OnInit {
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;

  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;
  form!: UntypedFormGroup;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  unsubscribe: Subscription[] = [];
  title: string = "Ajout de DQ";

  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  types = [
    {label: 'Entreprise des travaux', value: 'EXECUTION'},
    {label: 'Mission de contrôle', value: 'CONTROLE'},
    {label: 'Bureau d\'étude', value: 'ETUDE'}
  ]

  boolResponse = [
    {label: "NON", value: "NON"},
    {label: "OUI", value: "OUI"}
  ]

  lot: any
  dq: any

  modeleDQ: any
  selectedModel: any

  constructor(
      private formBuilder: FormBuilder,
      private emitter: EmitterService,
      public activeModal: NgbActiveModal,
      private localeService: BsLocaleService,
      private dqService: DevisQuantitatifService,
      private uploadService: FolderUploadService,
      private modeleDqService: ModeleDqService,
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.dq = this.modalRefData?.dq;
    this.lot = this.modalRefData?.lot;
    console.log(this.lot);
    this.initForm();
    if (this.edit && this.dq && this.dq.uuid) {
      this.title = `Modifier le DQ: ${this.dq.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter un DQ";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      type: ['EXECUTION', [Validators.required]],
      lot: [this.lot ? this.lot.uuid : null, [Validators.required]],
      montantT: [0, [Validators.required]],
      file: [null],
      createdFromModel: ["NON", [Validators.required]],
      modeleDQ: [null]
    })
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.dq };
      console.log(data)
      if (data.type === "ENTREPRISE_TRAVAUX") {
        data.type = "EXECUTION";
      } else if (data.type === "MISSION_CONTROLE") {
        data.type = "CONTROLE";
      } else if (data.type === "BUREAU_ETUDE") {
        data.type = "ETUDE";
      }
      data.createdFromModel = !data.createdFromModel ? 'NON' : data.createdFromModel;
      this.selectedModel = data.createdFromModel === 'OUI' ? data.modeleDQ : null;
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(this.dq ? this.dq.folder : null)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  setModeleDQUuid(uuid) {
    if (uuid) {
      if (this.edit && ((this.selectedModel && this.selectedModel.uuid !== uuid) || !this.selectedModel)) {
        Swal.fire({
          title: '',
          text: 'Voulez-vous vraiment appliquer / changer de modèle ? Toutes les précédentes modifications seront perdues !',
          showCancelButton: true,
          showCloseButton: true,
          cancelButtonText: 'Annuler',
          confirmButtonText: 'Appliquer / Changer de modèle <i class="fas fa-rotate"></i>',
          confirmButtonColor: '#fb9923',
        }).then((willDelete) => {
          if (willDelete.dismiss) {
            this.modeleDQ = null
            this.f['modeleDQ'].setValue(null);
          } else {
            this.f['modeleDQ'].setValue(uuid)
            this.onLoadModeleDQ(uuid)
          }
        });
      } else {
        this.f['modeleDQ'].setValue(uuid)
        this.onLoadModeleDQ(uuid)
      }
    } else {
      this.modeleDQ = null
      this.f['modeleDQ'].setValue(null);
    }
  }

  onLoadModeleDQ(uuid) {
    if(!this.modeleDQ){
      this.modeleDqService.show(uuid).subscribe((res: any) => {
        if (res) { this.modeleDQ = res;  }
      });
    }
  }

  onConfirm() {
    this.submitted = true;
    console.log(this.form)
    if(this.form.invalid) {
      return
    }
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-primary ms-2", cancelButton: "btn btn-danger" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Enregistrement",
      text: "Voulez-vous effectuer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-save-3-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.onSubmit();
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  onSubmit() {
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();
      const file = this.uploadService.getDataFileUpload()
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);

      const submittion = this.dqService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'DQ_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'DQ_ADD', payload: res.data});
              }
              this.activeModal.close('new')
            }
            this.emitter.stopLoading();
          }, error => {
            this.submitted = false;
            this.loading = false;
          }
      );
    } else {
      return;
    }
  }

  onClose(){
    this.form.reset()
    this.activeModal.close('ferme');
  }

  get f() {return this.form.controls;}

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

}
