// import { Globals } from '@shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { CategoriePlainte } from '@core/models/plainte/categorie-plainte';
import { CategoriePlainteService } from '@core/services/plainte/categorie-plainte.service';
import Swal from 'sweetalert2';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-categorie-pl-add',
  templateUrl: './categorie-pl-add.component.html',
  styleUrls: ['./categorie-pl-add.component.scss']
})
export class CategoriePlAddComponent implements OnInit {
  title: string = 'Ajouter une catégorie de plainte';
  categorie: CategoriePlainte;
  form!: UntypedFormGroup;
  loading: boolean = false;
  edit: boolean = false;
  submit: boolean = false;
  submitted: boolean = false;
  validation = GlobalComponent.validation;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    public activeModal: NgbActiveModal,
    private categorieService: CategoriePlainteService
  ) {
    this.edit = this.categorieService.edit;
    this.categorie = this.categorieService.getCategorie();
    this.title = (!this.edit) ? 'Ajouter une catégorie de plainte' : 'Modifier la catégorie de plainte ' + this.categorie.libelle;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.categorieService.getCategorie() };
      this.form.patchValue(data);
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      this.categorieService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'CATEGORIE_PLAINTE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'CATEGORIE_PLAINTE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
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

  close() {
    this.activeModal.close('Close');
  }
  get f() { return this.form.controls; }

}
