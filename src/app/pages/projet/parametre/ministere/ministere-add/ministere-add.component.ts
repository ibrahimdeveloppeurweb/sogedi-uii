import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Ministere } from '@core/models/sap-mod/ministere';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { MinistereService } from '@core/services/sap-mod/ministere.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ministere-add',
  templateUrl: './ministere-add.component.html',
  styleUrl: './ministere-add.component.scss'
})
export class MinistereAddComponent implements OnInit {
  edit: boolean = false;
  ministere!: Ministere;
  form!: FormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  theming = GlobalComponent.theming;
  title: string = "Ajouter un ministère";
  validation = GlobalComponent.validation;
  modalRefData = { edit: false, ministere: null };

  constructor(
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private uploadService: FolderUploadService,
    private ministereService: MinistereService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.ministere = this.modalRefData?.ministere;
    
    if (this.edit) {
      this.title = this.ministere ? `Modifier le ministère: ${this.ministere.libelle}` : "Ajouter un ministère";
      this.editForm()
    }
  }
  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
    });
  }

  editForm(): void {
    this.form.patchValue(this.ministere);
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
      const data = this.uploadService.onSaveFormData(form);
      const submittion = this.ministereService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'MINISTERE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'MINISTERE_ADD', payload: res.data});
            }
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

  close() {
    this.activeModal.close('Close');
  }

  get f() { return this.form.controls; }
}