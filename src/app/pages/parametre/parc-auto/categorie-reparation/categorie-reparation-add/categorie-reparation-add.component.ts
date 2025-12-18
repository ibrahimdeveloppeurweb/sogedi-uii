import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CategorieReparation } from '@core/models/parc-auto/categorie-reparation';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CategorieReparationService } from '@core/services/parc-auto/categorie-reparation.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-categorie-reparation-add',
  templateUrl: './categorie-reparation-add.component.html',
  styleUrls: ['./categorie-reparation-add.component.scss']
})
export class CategorieReparationAddComponent implements OnInit {
  @Input() modalRefData: any;
  
  title: string = 'Catégorie de réparation';
  categorieReparation: CategorieReparation;
  form: FormGroup;
  edit: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  validators = GlobalComponent.validation;
  toast = GlobalComponent.Toast;

  constructor(
    public activeModal: NgbActiveModal,
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private categorieReparationService: CategorieReparationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    this.edit = this.modalRefData?.edit;
    this.categorieReparation = this.modalRefData?.categorieReparation;

    if (this.edit && this.categorieReparation && this.categorieReparation.uuid) {
      this.title = `Modifier la catégorie de réparation: ${this.categorieReparation.libelle}`;
      this.editForm();
    } else {
      this.title = "Ajouter une nouvelle catégorie de réparation";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
    });
  }
  
  editForm() {
    if (this.edit && this.categorieReparation) {
      this.categorieReparationService.show(this.categorieReparation.uuid).subscribe((res: any) => {
        const data = res.data;
        this.form.patchValue(data);
      });
    }
  }
  onConfirm() {
    this.submitted = true;
    if(this.form.invalid) {
      return;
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
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      
      this.categorieReparationService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');          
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
