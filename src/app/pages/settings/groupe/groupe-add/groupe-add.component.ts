import Swal from 'sweetalert2';
import { Groupe } from '@core/models/setting/groupe';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { GroupeService } from '@core/services/setting/groupe.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-groupe-add',
  templateUrl: './groupe-add.component.html',
  styleUrl: './groupe-add.component.scss'
})
export class GroupeAddComponent implements OnInit, OnDestroy {
  @Input() modalRefData: any;
  @Input() edit: boolean = false;

  adjointSelected: any;
  chefSelected: any;
  groupe!: Groupe;

  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;

  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  title: string = "Ajouter un groupe";
  confirmed: Array<any> = [];
  disabled: boolean = false;

  typeRow = [
    { label: 'Groupe', value: 'GROUPE' },
    { label: 'Unité', value: 'UNITE' },
    { label: "Conseil d'administration", value: 'CONSEIL' },
  ];

  constructor(
    private emitter: EmitterService,
    private activeModal: NgbActiveModal,
    private groupeService: GroupeService,
    private formBuilder: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    this.edit = this.modalRefData?.edit;
    this.groupe = this.modalRefData?.groupe;

    if(this.edit){
      this.title = this.groupe ? `Modifier le groupe: ${this.groupe.libelle}`: "Ajouter un nouveau groupe";
      this.editForm()
    }
  
  }

  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      type: ['GROUPE', [Validators.required]],
      chef: [null],
      adjoint: [null],
    });
  }
  editForm(): void{
    if(this.edit){
      this.groupeService.show(this.groupe.uuid).subscribe((res:any)=> {
        const data = res.data
        this.chefSelected = data.chef;
        this.adjointSelected = data.adjoint;
        this.form.patchValue(data)
        this.f['chef'].setValue(data.chef.uuid)
        this.f['adjoint'].setValue(data.adjoint.uuid)      
      })
    }
  }
  
  setChefUuid(uuid) {
    if (uuid) {
      this.f['chef'].setValue(uuid);
    }else{
      this.f['chef'].setValue(null);
    }
  }
  setAdjointUuid(uuid) {
    if (uuid) {
      this.f['adjoint'].setValue(uuid);
    }else{
      this.f['adjoint'].setValue(null);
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

      const submittion = this.groupeService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'GROUPE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'GROUPE_ADD', payload: res.data});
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

  ngOnDestroy(): void {
    // cleanup si besoin
  }
  get f() {
    return this.form.controls;
  }
}
