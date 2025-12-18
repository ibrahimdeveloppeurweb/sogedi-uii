import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Pnd } from '@core/models/projet/pnd';
import { Annee } from '@core/models/setting/annee';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PndService } from '@core/services/projet/pnd.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pnd-add',
  templateUrl: './pnd-add.component.html',
  styleUrl: './pnd-add.component.scss'
})
export class PndAddComponent implements OnInit, OnDestroy {
  pnd!: Pnd;
  modalRefData: any;
  annees: Annee[] = [];
  edit: boolean = false;
  form!: UntypedFormGroup;
  loading: boolean = false;
  isLoading: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  flatpickr= GlobalComponent.flatpickrOptions;
  title: string = "Ajouter un pnd";
  typeRow = [
    {label: "EXECUTION", value: "EXECUTION"},
    {label: "FONCTIONNEMENT SOGEDI", value: "FONCTIONNEMENT_AGEROUTE"},
  ];
  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];

  constructor(
    private pndService: PndService,
    private emitter: EmitterService,
    private anneeService: AnneeService,
    private activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private uploadService: FolderUploadService,
    private dateHelperService: DateHelperService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.getAnnees();
    this.edit = this.modalRefData?.edit;
    this.pnd = this.modalRefData?.pnd;
    
    if (this.edit) {
      this.title = this.pnd ? `Modifier le pnd: ${this.pnd.libelle}` : "Ajouter un pnd";
      this.editForm()
    }
  }

  getAnnees() {
    this.anneeService.index().subscribe(res => {
      this.annees = res
    })
  }

  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      type: ['EXECUTION', [Validators.required]],
      numero: [null, [Validators.required]],
      anneeD: [null, [Validators.required]],
      anneeF: [null, [Validators.required]],
      annee: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
    });
  }

  editForm(): void {
    this.form.patchValue(this.pnd);
    this.form.get('annee').setValue(this.pnd.annee ? this.pnd.annee.uuid : null);
    this.form.get('anneeD').setValue(new Date(this.pnd.anneeD));
    this.form.get('anneeF').setValue(new Date(this.pnd.anneeF));

    this.filesContent = this.uploadService.onLoadFiles(this.pnd.folder)
    this.files = this.filesContent.files;
    this.inFiles = this.filesContent.inFiles;
  }

  onSelectDate(): void {
    const startControl = this.form.get('anneeD');
    const endControl = this.form.get('anneeF');
    
    const compareDate = DateHelperService.compareFlatpickrDate(startControl.value, endControl.value);
    if(compareDate) {
      this.toast.fire({icon: 'warning', title: "" ,text: 'L\'année de début ne peut être supérieur à l\'année de fin !', timer: 5000 });
      endControl.reset()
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
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);

      const submittion = this.pndService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PND_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PND_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        }, error => { 
          this.submitted = false;
          this.loading = false;
        }
      );

      this.unsubscribe.push(submittion);
    } else {
      return;
    }
  }

  close() {
    this.activeModal.dismiss('Cancel');
  }

  get f() { return this.form.controls; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}