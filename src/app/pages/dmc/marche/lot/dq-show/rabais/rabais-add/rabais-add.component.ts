import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, UntypedFormGroup, Validators} from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
import { RabaisService } from '@core/services/dmc/rabais.service';
import {GlobalComponent} from "../../../../../../../global-component";
import {Subscription} from "rxjs";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {RessourceDqService} from "@services/dmc/ressource-dq.service";

defineLocale('fr', frLocale);

@Component({
  selector: 'app-rabais-add',
  templateUrl: './rabais-add.component.html',
  styleUrls: ['./rabais-add.component.scss']
})
export class RabaisAddComponent implements OnInit {
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;

  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;
  form!: UntypedFormGroup;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  unsubscribe: Subscription[] = [];
  title: string = "Ajouter un rabais";

  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  rabais: any
  dq: any
  sectionsList: any[] = []
  dataSections: any[] = []

  constructor(
      private formBuilder: FormBuilder,
      private emitter: EmitterService,
      public activeModal: NgbActiveModal,
      private localeService: BsLocaleService,
      private uploadService: FolderUploadService,
      private ressourceDqService: RessourceDqService,
      private rabaisService: RabaisService,
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    console.log(this.edit);
    this.rabais = this.modalRefData?.rabais;
    this.dq = this.modalRefData?.rabais;
    this.sectionsList = this.getDqSections(this.dq)
    this.initForm();
    if (this.edit && this.rabais && this.rabais.uuid) {
      this.title = `Modifier le rabais: ${this.rabais.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter un rabais";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
      dq: [null, [Validators.required]],
      taux: [0, [Validators.required]],
      sections: [null, [Validators.required]]
    })
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.rabais };
      console.log(data)

      this.form.patchValue(data);

      const selected = [];
      const sections = data.sections
      if (sections.length > 0) {
        sections.forEach((item) => {
          selected.push(item.uuid)
        })
        this.dataSections = selected;
        this.f['sections'].setValue(selected)
      }

      this.filesContent = this.uploadService.onLoadFiles(this.rabais ? this.rabais.folder : null)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  onSelectingSections(values) {
    let selectedSections = []
    if (values && values.length > 0) {
      this.sectionsList.find((item) => {
        if (values.includes(item.uuid)) {
          selectedSections.push(item)
        }
      })
    }

    if (selectedSections && selectedSections.length > 0) {
      selectedSections.forEach(section => {
        //
      });
    }
  }

  getDqSections(dq) {
    let sections = []
    if (dq) {
      sections =  this.dq.options.filter(option => option.parent === null)
      this.f['dq'].setValue(dq.uuid)
    }
    console.log(sections)
    return sections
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

      const submittion = this.rabaisService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'RABAIS_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'RABAIS_ADD', payload: res.data});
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
