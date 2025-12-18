// import { Globals } from '@shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CaracteristiquePlainte } from '@core/models/plainte/caracteristique-plainte';
import { CaracteristiquePlainteService } from '@core/services/plainte/caracteristique-plainte.service';
import Swal from 'sweetalert2';
import { GlobalComponent } from 'src/app/global-component';
@Component({
  selector: 'app-caracteristique-pl-add',
  templateUrl: './caracteristique-pl-add.component.html',
  styleUrls: ['./caracteristique-pl-add.component.scss']
})
export class CaracteristiquePlAddComponent implements OnInit {
  title: string = 'CARACTÉRISTIQUE';
  caracteristique: CaracteristiquePlainte;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  validation = GlobalComponent.validation;
  // required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    public activeModal: NgbActiveModal,
    private caracteristiqueService: CaracteristiquePlainteService
  ) {
    this.edit = this.caracteristiqueService.edit;
    this.caracteristique = this.caracteristiqueService.getCaracteristique();
    this.title = (!this.edit) ? 'Ajouter une caractéristique de plainte' : 'Modifier la caractéristique de la plainte ' + this.caracteristique.libelle;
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
      const data = { ...this.caracteristiqueService.getCaracteristique() };
      this.form.patchValue(data);
    }
  }
  // onSubmit() {
  //   this.submit = true;
  //   if (this.form.valid) {
  //     const data = this.form.value;
  //     this.caracteristiqueService.add(data).subscribe(
  //       res => {
  //         if (res.status === 'success') {
  //           this.modal.close('new');
  //           this.modal.dismiss();
  //           if (this.form.value.uuid) {
  //             this.emitter.emit({ action: 'CARACTERISTIQUE_PLAINTE_UPDATED', payload: res.data });
  //           } else {
  //             this.emitter.emit({ action: 'CARACTERISTIQUE_PLAINTE_ADD', payload: res.data });
  //           }
  //         }
  //         this.emitter.stopLoading();
  //       },
  //       error => { });
  //   } else {
  //     return;
  //   }
  // }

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
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      this.caracteristiqueService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'CARACTERISTIQUE_PLAINTE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'CARACTERISTIQUE_PLAINTE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  close() {
    this.activeModal.close('Close');
  }
  get f() { return this.form.controls; }

}
