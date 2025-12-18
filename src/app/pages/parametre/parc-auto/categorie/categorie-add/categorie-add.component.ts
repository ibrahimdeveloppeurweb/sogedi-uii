import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Categorie } from '@core/models/parc-auto/categorie';
import { CategorieService } from '@core/services/parc-auto/categorie.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-categorie-add',
  templateUrl: './categorie-add.component.html',
  styleUrls: ['./categorie-add.component.scss']
})
export class CategorieAddComponent implements OnInit {
  @Input() modalRefData: any;
  
  title: string = 'Catégorie';
  categorie: Categorie;
  form: FormGroup;
  edit: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  validation = GlobalComponent.validation;
  toast = GlobalComponent.Toast;

  constructor(
    public activeModal: NgbActiveModal,
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    private categorieService: CategorieService,
    private uploadService: FolderUploadService
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    this.edit = this.modalRefData?.edit;
    this.categorie = this.modalRefData?.categorie;

    if (this.edit && this.categorie && this.categorie.uuid) {
      this.title = `Modifier la catégorie: ${this.categorie.libelle}`;
      this.editForm();
    } else {
      this.title = "Ajouter une nouvelle catégorie";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      conso: [null, [Validators.required]],
      nbrPlace: [null, [Validators.required]]
    });
  }

  editForm() {
    if (this.edit && this.categorie) {
      this.categorieService.show(this.categorie.uuid).subscribe((res: any) => {
        const data = res.data;
        this.form.patchValue(data);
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
      const data = this.form.getRawValue();
      const form = this.uploadService.onSaveFileUpload(data, null);
      
      this.categorieService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            this.emitter.emit({ action: 'CATEGORIE_ADD', payload: res.data });
          }
          this.emitter.stopLoading();
        },
        error => { 
          this.submitted = false;
          this.loading = false;
        });
    } else {
      return;
    }
  }

  close() {
    this.activeModal.close('Close');
  }
  
  get f() { return this.form.controls; }

}
