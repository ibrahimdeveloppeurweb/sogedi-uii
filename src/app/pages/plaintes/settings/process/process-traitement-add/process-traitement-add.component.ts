import { Component, OnInit } from '@angular/core';
// import { Globals } from '@theme/shared/utils/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ProcessTraitement } from '@core/models/plainte/process-traitement';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EtapeTraitementService } from '@core/services/plainte/etape-traitement.service';
import { ProcessTraitementService } from '@core/services/plainte/process-traitement.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-process-traitement-add',
  templateUrl: './process-traitement-add.component.html',
  styleUrls: ['./process-traitement-add.component.scss']
})
export class ProcessTraitementAddComponent implements OnInit {

  process: ProcessTraitement;
  title: string = 'PROCESS';
  form: FormGroup;
  // chefSelected: any;
  etapeRow = [];
  edit: boolean = false;
  submit: boolean = false;
  categorieSelected: any;
  loading: boolean = false;
  submitted: boolean = false;
  validation = GlobalComponent.validation;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private etapeService: EtapeTraitementService,
    public activeModal: NgbActiveModal,
    private processService: ProcessTraitementService
  ) {
    this.edit = this.processService.edit;
    this.process = this.processService.getProcess();
    this.title = (!this.edit) ? 'Ajouter un processus de traitement' : 'Modifier le processus de traitement' + this.process.categorie.libelle;
    this.newForm();
    // this.etapeService.getList().subscribe(res => {
    //   this.etapeRow = res;
    // });

    this.etapeService.index().subscribe((res:any) => {
      this.etapeRow = res;
    })
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      categorie: [null, [Validators.required]],
      niveau: [0, [Validators.required, Validators.min(0)]],
      options: this.formBuild.array([]),  
    });
  }
  editForm() {
    // if(this.edit) {
    //   const data = {...this.processService.getProcess()};
    //   this.categorieSelected = data.categorie;
    //   this.form.patchValue(data);
    //   this.f.categorie.setValue(data.categorie.uuid)
    //   data.optionProcesses.forEach((item) => {
    //     this.options.push(
    //       this.formBuild.group({
    //         uuid: [item.uuid],
    //         id: [item.id],
    //         niveau: [item.niveau, [Validators.required]],
    //         etape: [item.etape.uuid, [Validators.required]],
    //       })
    //     );
    //   })
    // }
  }
  setCategorieUuid(uuid) {
    if (uuid) {
      this.f['categorie'].setValue(uuid);
    }else{
      this.f['categorie'].setValue(null);
    }
  }
  addOption(){
    const currentNiveau = this.f['niveau'].value;
    this.options.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        niveau: [currentNiveau + 1, [Validators.required]],
        etape: [null, [Validators.required]],
      })
    );
    this.f['niveau'].setValue(currentNiveau + 1);
  }
  loadOption() {
    this.options.clear();
    const niveau = this.f['niveau'].value;
    for (let i = 1; i <= niveau; i++) {
      this.options.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          niveau: [i, [Validators.required]],
          etape: [null, [Validators.required]],
        })
      );
    }
  }
  onDeleteOption(index: number) {
    this.options.removeAt(index);
    const newNiveau = Math.max(0, this.f['niveau'].value - 1);
    this.f['niveau'].setValue(newNiveau);
    
    // Réindexer les niveaux restants
    this.options.controls.forEach((control, idx) => {
      control.get('niveau').setValue(idx + 1);
    });
  }

  // setCategorieUuid(uuid) {
  //   if (uuid) {
  //     this.f['categorie'].setValue(uuid);
  //   }else{
  //     this.f['categorie'].setValue(null);
  //   }
  // }

  onSubmit() {
    
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      this.processService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PROCESS_TRAITEMENT_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'PROCESS_TRAITEMENT_ADD', payload: res.data});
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
  get f() { return this.form.controls; }
  get options() { return this.form.get('options') as FormArray; }
}
