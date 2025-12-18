import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValidatorsEnums } from '@core/enums/validators.enum';
import { ModeleService } from '@core/services/parc-auto/modele.service';
import { Modele } from '@core/models/parc-auto/modele';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-modele-add',
  templateUrl: './modele-add.component.html',
  styleUrls: ['./modele-add.component.scss']
})
export class ModeleAddComponent implements OnInit {
  @Input() modalRefData: any;
  
  title: string = 'Modèle';
  modele: Modele;
  form: FormGroup;
  marqueSelected?: any;
  edit: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  validation = GlobalComponent.validation;
  toast = GlobalComponent.Toast;

  constructor(
    public activeModal: NgbActiveModal,
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    private modeleService: ModeleService,
    private uploadService: FolderUploadService
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    this.edit = this.modalRefData?.edit;
    this.modele = this.modalRefData?.modele;

    if (this.edit && this.modele && this.modele.uuid) {
      this.title = `Modifier le type: ${this.modele.libelle}`;
      this.editForm();
    } else {
      this.title = "Ajouter un nouveau type";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      marque: [null, [Validators.required]],
    });
  }
  
  editForm() {
    if (this.edit && this.modele) {
      this.modeleService.show(this.modele.uuid).subscribe((res: any) => {
        const data = res.data;
        this.marqueSelected = {
          title: data.marque.libelle,
          detail: data.marque.detail
        };
        data.marque = data.marque.uuid;
        this.form.patchValue(data);
      });
    }
  }
  setMarqueUuid(uuid) {
    if(uuid) {
      this.f['marque'].setValue(uuid);
    } else {
      this.f['marque'].setValue(null);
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
      
      this.modeleService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('new');           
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
  
  get f() {return this.form.controls;}

}
