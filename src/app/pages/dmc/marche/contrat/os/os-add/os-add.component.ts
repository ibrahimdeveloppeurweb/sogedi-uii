import {UntypedFormGroup, Validators} from '@angular/forms';
import {Component, Input, OnInit} from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { OsService } from '@core/services/dmc/os.service';
import { TypeOsService } from '@core/services/dmc/type-os.service';
import {GlobalComponent} from "../../../../../../global-component";
import {Subscription} from "rxjs";
import {BsLocaleService} from "ngx-bootstrap/datepicker";
import Swal from "sweetalert2";
import {DateHelperService} from "@core/helpers/date-helper.service";

@Component({
  selector: 'app-os-add',
  templateUrl: './os-add.component.html',
  styleUrls: ['./os-add.component.scss']
})
export class OsAddComponent implements OnInit {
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

  boolResponse = [
    {label: "NON", value: "NON"},
    {label: "OUI", value: "OUI"}
  ]

  contratM: any
  os: any

  type: any
  selectedType: any

  constructor(
      private formBuilder: FormBuilder,
      private emitter: EmitterService,
      public activeModal: NgbActiveModal,
      private localeService: BsLocaleService,
      private osService: OsService,
      private uploadService: FolderUploadService,
      private typeOsService: TypeOsService,
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    console.log(this.edit);
    this.os = this.modalRefData?.os;
    this.contratM = this.modalRefData?.contratM;
    this.initForm();
    if (this.edit && this.os && this.os.uuid) {
      this.title = `Modifier l'OS: ${this.os.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter un OS";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      typeOs: [null, [Validators.required]],
      dateOs: [null, [Validators.required]],
      contratM: [this.contratM ? this.contratM?.uuid : null],
      typeContratM: [this.contratM ? this.contratM?.type : null],
      isTheStartingOs: ['NON', [Validators.required]],
      dateDemarrage: [null]
    })
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.os };
      console.log(data)
      this.selectedType = data.typeOs;
      data.isTheStartingOs = data.dateDemarrage ? "OUI" : "NON"
      data.dateOs = data.dateOs ? DateHelperService.fromJsonDate(data.dateOs) : null;
      data.dateDemarrage = data.dateDemarrage ? DateHelperService.fromJsonDate(data.dateDemarrage) : null;
      this.form.patchValue(data);
      this.selectedType = data.typeOs ? data.typeOs : null;
      this.f['typeOs'].setValue(data.typeOs ? data.typeOs.uuid : null)

      this.f['contratM'].setValue(this.contratM ? this.contratM.uuid : data.contratM.uuid)
      this.f['typeContratM'].setValue(data.contratM ? data.contratM.type : this.contratM.type)
      this.filesContent = this.uploadService.onLoadFiles(this.os ? this.os.folder : null)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  setTypeUuid(uuid) {
    if (uuid) {
      this.f['typeOs'].setValue(uuid)
      this.onLoadTypeOs(uuid)
    } else {
      this.selectedType = null
      this.f['typeOs'].setValue(null)
    }
  }

  onLoadTypeOs(uuid) {
    if(!this.type){
      this.typeOsService.show(uuid).subscribe((res: any) => {
        if (res) { this.type = res;  }
      });
    }
  }

  onConfirm() {
    this.submitted = true;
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

      const submittion = this.osService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'OS_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'OS_ADD', payload: res.data});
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
