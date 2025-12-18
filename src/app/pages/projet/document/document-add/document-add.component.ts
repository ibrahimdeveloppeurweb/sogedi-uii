import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-document-add',
  templateUrl: './document-add.component.html',
  styleUrl: './document-add.component.scss'
})
export class DocumentAddComponent implements OnInit, OnDestroy {
  title: string = '';
  edit: boolean = false;
  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  unsubscribe: Subscription[] = [];
  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];

  constructor(
    private activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private uploadService: FolderUploadService
  ) {
    this.title = 'Ajouter des documents supplémentaires';
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null]
    });
  }

  ngOnInit(): void { }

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
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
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