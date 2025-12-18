import Swal from 'sweetalert2';
import { ZoneIndustrielle } from '@core/models/alerte-zone/alerte-zone';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ZoneIndustrielleService } from '@core/services/zone-industrielle/zone-industrielle.service';

@Component({
  selector: 'app-zone-industrielle-add',
  templateUrl: './zone-industrielle-add.component.html',
  styleUrl: './zone-industrielle-add.component.scss'
})
export class ZoneIndustrielleAddComponent implements OnInit, OnDestroy {
  @Input() modalRefData: any;
  @Input() edit: boolean = false;

  zoneIndustrielle!: ZoneIndustrielle;

  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;

  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  title: string = "Ajouter une zone industrielle";
  confirmed: Array<any> = [];
  disabled: boolean = false;

  constructor(
    private emitter: EmitterService,
    private activeModal: NgbActiveModal,
    private zoneIndustrielleService: ZoneIndustrielleService,
    private formBuilder: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    this.edit = this.modalRefData?.edit;
    this.zoneIndustrielle = this.modalRefData?.zoneIndustrielle;

    if(this.edit){
      this.title = this.zoneIndustrielle ? `Modifier la zone industrielle: ${this.zoneIndustrielle.libelle}`: "Ajouter une nouvelle zone industrielle";
      this.editForm();
    }
  }

  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      description: [null],
      superficie: [null, [Validators.min(0)]],
      adresse: [null],
      lng: [null, [Validators.min(-180), Validators.max(180)]],
      lat: [null, [Validators.min(-90), Validators.max(90)]],
    });
  }

  editForm(): void{
    if(this.edit){
      this.zoneIndustrielleService.show(this.zoneIndustrielle.uuid).subscribe((res: any) => {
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
      const form = this.form.getRawValue();

      // Convert numeric fields to numbers if they exist
      if (form.superficie) {
        form.superficie = parseFloat(form.superficie);
      }
      if (form.lng) {
        form.lng = parseFloat(form.lng);
      }
      if (form.lat) {
        form.lat = parseFloat(form.lat);
      }

      const submittion = this.zoneIndustrielleService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'ZONE_INDUSTRIELLE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'ZONE_INDUSTRIELLE_ADD', payload: res.data});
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