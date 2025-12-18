import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { Carburant } from '@core/models/parc-auto/carburant';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CarburantService } from '@core/services/parc-auto/carburant.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-carburant-add',
  templateUrl: './carburant-add.component.html',
  styleUrls: ['./carburant-add.component.scss']
})
export class CarburantAddComponent implements OnInit {
  @Input() modalRefData: any;
  
  title: string = 'Carburant';
  carburant: Carburant;
  form: FormGroup;
  edit: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  validator = GlobalComponent.validation;
  toast = GlobalComponent.Toast;

  constructor(
    public activeModal: NgbActiveModal,
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    private carburantService: CarburantService,
    private uploadService: FolderUploadService
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    this.edit = this.modalRefData?.edit;
    this.carburant = this.modalRefData?.carburant;

    if (this.edit && this.carburant && this.carburant.uuid) {
      this.title = `Modifier le carburant: ${this.carburant.libelle}`;
      this.editForm();
    } else {
      this.title = "Ajouter un nouveau carburant";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      montant: [0, [Validators.required]],
    });
  }
  
  editForm() {
    if (this.edit && this.carburant) {
      this.carburantService.show(this.carburant.uuid).subscribe((res: any) => {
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
      
      this.carburantService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'CARBURANT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'CARBURANT_ADD', payload: res.data });
            }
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
