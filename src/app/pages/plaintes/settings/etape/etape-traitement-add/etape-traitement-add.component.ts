// import { Globals } from '@shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EtapeTraitement } from '@core/models/plainte/etape-traitement';
import { EtapeTraitementService } from '@core/services/plainte/etape-traitement.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-etape-traitement-add',
  templateUrl: './etape-traitement-add.component.html',
  styleUrls: ['./etape-traitement-add.component.scss']
})
export class EtapeTraitementAddComponent implements OnInit {
  title: string = 'ETAPE';
  etape: EtapeTraitement;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  validation = GlobalComponent.validation;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    public activeModal: NgbActiveModal,
    private etapeService: EtapeTraitementService
  ) {
    this.edit = this.etapeService.edit;
    this.etape = this.etapeService.getEtape();
    this.title = (!this.edit) ? 'Ajouter une étape de plainte' : 'Modifier l étape de plainte ' + this.etape.libelle;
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
      const data = { ...this.etapeService.getEtape() };
      this.form.patchValue(data);
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      this.etapeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'ETAPE_TRAITEMENT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'ETAPE_TRAITEMENT_ADD', payload: res.data });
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
