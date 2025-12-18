import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Programme } from '@core/models/projet/programme';
import { Annee } from '@core/models/setting/annee';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ProgrammeService } from '@core/services/projet/programme.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-programme-add',
  templateUrl: './programme-add.component.html',
  styleUrl: './programme-add.component.scss'
})
export class ProgrammeAddComponent implements OnInit, OnDestroy {
  annees: Annee[] = [];
  edit: boolean = false;
  programme!: Programme;
  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  flatpickr= GlobalComponent.flatpickrOptions;
  modalRefData = { edit: false, programme: null };
  title: string = "Ajouter un programme projet";
  typeRow = [
    { label: "PROGRAMME PUBLIC PRIVÉ", value: "PPP" },
    { label: "PROGRAMME BAILLEUR", value: "BAILLEUR" },
    // { label: "PROGRAMME D'ENTRETIENT ROUTIER", value: "PER" },
    { label: "PROGRAMME INDUSTRIEL", value: "PI" }
  ];

  constructor(
    private emitter: EmitterService,
    private anneeService: AnneeService,
    private activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private programmeService: ProgrammeService,
    private dateHelperService: DateHelperService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.getAnnees();
    this.edit = this.modalRefData?.edit;
    this.programme = this.modalRefData?.programme;
    
    if (this.edit) {
      this.title = this.programme ? `Modifier le programme: ${this.programme.libelle}` : "Ajouter un programme projet";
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
      annee: [null, [Validators.required]],
      type: ['PPP', [Validators.required]],
      typeP: ['PROJET', [Validators.required]],
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
    });
  }

  editForm(): void {
    this.programme.dateD = DateHelperService.fromJsonDate(this.programme.dateD);
    this.programme.dateF = DateHelperService.fromJsonDate(this.programme.dateF);
    this.form.patchValue(this.programme);
    this.form.get('annee').setValue(this.programme.annee ? this.programme.annee.uuid : null);
  }

  onSelectDate(): void {

    const compareDate = DateHelperService.compareNgbDateStruct(this.form.get('dateD').value, this.form.get('dateF').value);
    if(!compareDate && this.f['dateD'].value  && this.f['dateF'].value) {
      this.toast.fire({icon: 'warning', title: "" ,text: 'La date de début ne peut être supérieur à la date de fin !', timer: 5000 });
      this.form.get('dateF').reset()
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
      const submittion = this.programmeService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PROGRAMME_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PROGRAMME_ADD', payload: res.data});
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
    this.activeModal.close('Close');
  }

  get f() { return this.form.controls; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}