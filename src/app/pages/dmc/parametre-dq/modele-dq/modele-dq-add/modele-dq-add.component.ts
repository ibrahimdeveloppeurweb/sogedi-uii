import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, UntypedFormGroup, Validators} from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
import { ModeleDqService } from '@core/services/dmc/modele-dq.service';
import { RessourceDqService } from '@core/services/dmc/ressource-dq.service';
import {GlobalComponent} from "../../../../../global-component";
import {Subscription} from "rxjs";

defineLocale('fr', frLocale);

@Component({
  selector: 'app-modele-dq-add',
  templateUrl: './modele-dq-add.component.html',
  styleUrls: ['./modele-dq-add.component.scss']
})
export class ModeleDqAddComponent implements OnInit {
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

  modeleDq: any
  ressources: any[] = []
  sections: any[] = []
  selectedData: any[] = [];

  constructor(
      private formBuilder: FormBuilder,
      private emitter: EmitterService,
      public activeModal: NgbActiveModal,
      private localeService: BsLocaleService,
      private uploadService: FolderUploadService,
      private modeleDqService: ModeleDqService,
      private ressourceDqService: RessourceDqService,
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    console.log(this.edit);
    this.modeleDq = this.modalRefData?.modeleDq;
    this.initForm();
    this.getRessources()
    if (this.edit && this.modeleDq && this.modeleDq.uuid) {
      this.title = `Modifier le modèle DQ: ${this.modeleDq.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter un modèle DQ";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
      ressources: [null, [Validators.required]]
    })
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.modeleDq };
      console.log(data)

      this.form.patchValue(data);

      const selected = [];
      const ressources = data.ressources
      if (ressources.length > 0) {
        ressources.forEach((item) => {
          if (item.isSection) {
            selected.push(item.uuid)
          }
        })
        this.selectedData = selected;
        this.f['ressources'].setValue(selected)
      }

      this.filesContent = this.uploadService.onLoadFiles(this.modeleDq ? this.modeleDq.folder : null)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  getRessources() {
    this.ressourceDqService.index().subscribe((res: any) => {
      console.log(res)
      if (res) {
        this.ressources = res
        this.sections =  this.ressources.filter(r => r.parent === null)
      }
    })
  }

  onSelectingRessource(values) {
    let selectedRessources = []
    if (values && values.length > 0) {
      this.ressources.find((item) => {
        if (values.includes(item.uuid)) {
          selectedRessources.push(item)
        }
      })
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

      const submittion = this.modeleDqService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'MODELE_DQ_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'MODELE_DQ_ADD', payload: res.data});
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
