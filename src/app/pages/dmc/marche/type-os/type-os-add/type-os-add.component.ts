import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, UntypedFormGroup, Validators} from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TypeOsService } from '@core/services/dmc/type-os.service';
import {GlobalComponent} from "../../../../../global-component";
import {Subscription} from "rxjs";
import {BsLocaleService} from "ngx-bootstrap/datepicker";
import Swal from "sweetalert2";

@Component({
  selector: 'app-type-os-add',
  templateUrl: './type-os-add.component.html',
  styleUrls: ['./type-os-add.component.scss']
})
export class TypeOsAddComponent implements OnInit {
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;

  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;
  form!: UntypedFormGroup;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  unsubscribe: Subscription[] = [];
  title: string = "Ajouter un modèle DQ";

  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  type: any

  constructor(
      private formBuilder: FormBuilder,
      private emitter: EmitterService,
      public activeModal: NgbActiveModal,
      private localeService: BsLocaleService,
      private uploadService: FolderUploadService,
      private typeOsService: TypeOsService
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    console.log(this.edit);
    this.type = this.modalRefData?.type;
    this.initForm();
    if (this.edit && this.type && this.type.uuid) {
      this.title = `Modifier le type d'OS: ${this.type.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter un type d'OS";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]]
    })
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.type };
      console.log(data)

      this.form.patchValue(data);

      this.filesContent = this.uploadService.onLoadFiles(this.type ? this.type.folder : null)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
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

      const submittion = this.typeOsService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'TYPE_OS_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'TYPE_OS_ADD', payload: res.data});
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
