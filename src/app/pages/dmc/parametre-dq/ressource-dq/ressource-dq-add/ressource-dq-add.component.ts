import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, UntypedFormGroup, Validators} from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
import { RessourceDqService } from '@core/services/dmc/ressource-dq.service';
import {GlobalComponent} from "../../../../../global-component";
import {Subscription} from "rxjs";

defineLocale('fr', frLocale);

@Component({
  selector: 'app-ressource-dq-add',
  templateUrl: './ressource-dq-add.component.html',
  styleUrls: ['./ressource-dq-add.component.scss']
})
export class RessourceDqAddComponent implements OnInit {
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;

  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;
  form!: UntypedFormGroup;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  unsubscribe: Subscription[] = [];
  title: string = "Ajouter une ressource DQ";

  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  ressource: any
  parent: any
  selectedParent: any

  constructor(
      private formBuilder: FormBuilder,
      private emitter: EmitterService,
      public activeModal: NgbActiveModal,
      private localeService: BsLocaleService,
      private uploadService: FolderUploadService,
      private ressourceDqService: RessourceDqService,
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    console.log(this.edit);
    this.ressource = this.modalRefData?.ressource;
    this.initForm();
    if (this.edit && this.ressource && this.ressource.uuid) {
      this.title = `Modifier la ressource DQ: ${this.ressource.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter une ressource DQ";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      code: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      unite: [null],
      parent: [null],
    })
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.ressource };
      console.log(data)

      this.form.patchValue(data);
      this.f['parent'].setValue(data.parent ? data.parent.uuid : null);
      this.selectedParent =  data.parent ? data.parent : null

      this.filesContent = this.uploadService.onLoadFiles(this.ressource ? this.ressource.folder : null)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  setParentUuid(uuid) {
    if (uuid) {
      this.f['parent'].setValue(uuid)
      this.onLoadParent(uuid)
    } else {
      this.parent = null
      this.f['parent'].setValue(null);
    }
  }

  onLoadParent(uuid) {
    if(!this.parent){
      this.ressourceDqService.show(uuid).subscribe((res: any) => {
        if (res) { this.parent = res;  }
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

      const submittion = this.ressourceDqService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'RESSOURCE_DQ_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'RESSOURCE_DQ_ADD', payload: res.data});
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
