import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValidatorsEnums } from '@core/enums/validators.enum';
import { SerieService } from '@core/services/parc-auto/serie.service';
import { Serie } from '@core/models/parc-auto/serie';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-serie-add',
  templateUrl: './serie-add.component.html',
  styleUrls: ['./serie-add.component.scss']
})
export class SerieAddComponent implements OnInit {
  @Input() modalRefData: any;
  
  title: string = 'Série';
  serie: Serie;
  form: FormGroup;
  edit: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  modeleSelected: any;
  validation = GlobalComponent.validation;
  toast = GlobalComponent.Toast;

  constructor(
    public activeModal: NgbActiveModal,
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    private serieService: SerieService,
    private uploadService: FolderUploadService
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    this.edit = this.modalRefData?.edit;
    this.serie = this.modalRefData?.serie;

    if (this.edit && this.serie && this.serie.uuid) {
      this.title = `Modifier la série: ${this.serie.libelle}`;
      this.editForm();
    } else {
      this.title = "Ajouter une nouvelle série";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      modele: [null, [Validators.required]],
    });
  }
  
  editForm() {
    if (this.edit && this.serie) {
      this.serieService.show(this.serie.uuid).subscribe((res: any) => {
        const data = res.data;
        this.modeleSelected = {
          title: data.modele.title,
          detail: data.modele.detail
        };
        data.modele = data.modele.uuid;
        this.form.patchValue(data);
      });
    }
  }
  setModeleUuid(uuid) {
    if (uuid) {
      this.f['modele'].setValue(uuid);
    } else {
      this.f['modele'].setValue(null);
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
      
      this.serieService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'SERIE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'SERIE_ADD', payload: res.data });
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
