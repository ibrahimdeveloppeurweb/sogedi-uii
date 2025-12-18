import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { Path } from '@core/models/security/path';
import { DualListComponent } from 'angular-dual-listbox';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Permission } from '@core/models/security/permission';
import { PathService } from '@core/services/security/path.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PermissionService } from '@core/services/security/permission.service';
import { FormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-permission-add',
  templateUrl: './permission-add.component.html',
  styleUrl: './permission-add.component.scss'
})
export class PermissionAddComponent implements OnInit, OnDestroy {
  modalRefData: any;
  edit: boolean = false;
  permission!: Permission;
  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  validation = GlobalComponent.validation;
  title: string = "Ajouter une permission";

  key!: string;
  filter = false;
  display!: string;
  keepSorted = true;
  pathRow: Path[] = [];
  userAdd: string = '';
  source: Array<any> = [];
  confirmed: Array<any> = [];
  disabled: boolean = false;
  sourceLeft: boolean = true;
	private DEFAULT_FORMAT = {
    add: 'Ajouter',
    remove: 'Supprimer',
    all: 'Tout selectionner',
    none: 'Annuler la selection',
    direction:
    DualListComponent.LTR,
    draggable: true
  };
  format: any = this.DEFAULT_FORMAT;
  private stations: Array<any> = [];
  private sourceStations: Array<any> = [];
  private confirmedStations: Array<any> = [];

  constructor(
    private emitter: EmitterService,
    private pathService: PathService,
    private activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private permissionService: PermissionService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.permission = this.modalRefData?.permission;
    
    if (this.edit) {
      this.title = this.permission ? `Modifier la permission: ${this.permission.nom}` : "Ajouter une nouvelle permission";
      this.editForm()
    }

    this.getPaths()
  }

  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      nom: [null, [Validators.required]],
      description: [null],
      paths: this.formBuilder.array([])
    });
  }

  editForm(): void {
    if(this.edit) {
      this.permissionService.show(this.permission.uuid).subscribe((res:any) => {
        const data = res.data
        this.confirmed = data.paths
        this.form.patchValue(data)
        this.pathRow = data.paths
      })
    }
  }

  getPaths() {
    this.pathService.index().subscribe((res:any) => {
      if(res){
        res.forEach((item:any) => {
          this.stations.push({
            key: item.id,
            station: item.libelle,
            state: item.uuid
          })
        });
        this.doReset();
      }
    })
  }

  setData(){
    this.paths.controls = [];
    this.confirmed.forEach(item =>{
      this.paths.controls.push(
        this.formBuilder.group({
          uuid: [item.state],
          libelle: [item.station],
        })
      );
    })
  }
  useStations() {
    this.key = 'key';
    this.display = 'station';
    this.keepSorted = true;
    this.source = this.sourceStations;
    this.confirmed = this.confirmedStations;
  }

  doReset() {
    this.sourceStations = JSON.parse(JSON.stringify(this.stations));
    this.confirmedStations = new Array<any>();
    if(this.edit){
      if(this.pathRow.length > 0){
        this.pathRow.forEach(item => {
          this.stations.forEach((key, i) => {
            if(item.id === key.key){ this.confirmedStations.push(this.stations[i]); }
          })
          this.paths.controls.push(
            this.formBuilder.group({
              uuid: [item.uuid],
              libelle: [item.libelle],
            })
          );
        })
      }
    }
    this.useStations();
  }

  filterBtn() { return (this.filter ? 'Hide Filter' : 'Show Filter'); }
  doDisable() { this.disabled = !this.disabled; }
  disableBtn() { return (this.disabled ? 'Enable' : 'Disabled'); }
  swapDirection() {
    this.sourceLeft = !this.sourceLeft;
    this.format.direction = this.sourceLeft ? DualListComponent.LTR : DualListComponent.RTL;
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

      const submittion = this.permissionService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PERMISSION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PERMISSION_ADD', payload: res.data});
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
  get paths() { return this.form.get('paths') as FormArray; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}