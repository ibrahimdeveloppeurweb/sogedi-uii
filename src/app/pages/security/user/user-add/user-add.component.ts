import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { PasswordValidator } from '@core/helpers/functions';
import { Agent } from '@core/models/rh/agent';
import { Path } from '@core/models/security/path';
import { Permission } from '@core/models/security/permission';
import { User } from '@core/models/security/user';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AgentService } from '@core/services/rh/agent.service';
import { PermissionService } from '@core/services/security/permission.service';
import { UserService } from '@core/services/security/user.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DualListComponent } from 'angular-dual-listbox';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-add',
  templateUrl: './user-add.component.html',
  styleUrl: './user-add.component.scss'
})
export class UserAddComponent implements OnInit, OnDestroy {
  modalRefData: any;
  edit: boolean = false;
  submit: boolean = false;
  form!: UntypedFormGroup;
  loading: boolean = false;
  isHidden: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  validation = GlobalComponent.validation;
  title: string = 'Ajouter un utilisateur';
  
  user: User;
  files: any[];
  agent: Agent;
  agentSelected: any;
  isRoot:boolean = false;
  filesListTab: string[];
  isAgent:boolean = false;
  type: string = 'INTERNE';
  filesList: string[] = [];
  filesNames: string[] = [];

  key!: string;
  filter = false;
  display!: string;
  keepSorted = true;
  pathRow: Path[] = [];
  userAdd: string = '';
  permissions: Permission[];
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
    private userService: UserService,
    private agentService: AgentService,
    private activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private uploadService: FolderUploadService,
    private permissionService: PermissionService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.user = this.modalRefData?.user;
    this.isRoot  = (this.user && this.user.type === 'ADMIN') ? true : false;
    
    if (this.edit) {
      this.title = this.user ? `Modifier l'utilisateur: ${this.user.title}` : "Ajouter une nouvel utilisateur";
      this.editForm()
    }
    
    this.getPermissions();
  }

  getPermissions() {
    this.permissionService.index('GESTION').subscribe(res => {
      if(res){
        // this.permissions = res;
        res.forEach(item => {
          this.stations.push({
            key: item.id,
            station: item.nom,
            state: item.uuid
          })
        });
        // this.editForm();
        this.doReset();
      }
    })
  }

  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      id: [null],
      uuid: [null],
      type: ['USER', [Validators.required]],
      agent: [null],
      username: [null, [Validators.required]],
      password: [null, [Validators.required, PasswordValidator]],
      roles: this.formBuilder.array([]),
    });
  }

  editForm(): void {
    if(this.edit) {
      this.userService.show(this.user.uuid).subscribe((res:any) => {
        const data = res;
        this.confirmed = data.droits;
        console.log(data)
        this.form.patchValue(data)
        this.permissions = data.droits

        if(data.type !== 'ADMIN' && data.agent){
          this.setAgentUuid(data.agent.uuid)
          this.agentSelected = {
            photoSrc: data.agent.photoSrc,
            title: data.agent.nom,
            detail: data.agent.email
          };
          this.agent = data.agent
        }
        
      })
    }
  }

  setAgentUuid(uuid) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.getAgents()
      this.isAgent = true;
    } else {
      this.f['agent'].setValue(null);
      this.agent = null;
      this.isAgent = false;
    }
  }

  getAgents() {
    if (this.f['agent'].value) {
      this.agentService.show(this.f['agent'].value).subscribe((res) => {
        if(res){
          this.agent = res
        }
      }, (error) => { })
    } else {
      this.agent = null;
    }
  }

  setData(){
    this.roles.controls = [];
    this.confirmed.forEach(item =>{
      this.roles.controls.push(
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
      if(this.permissions.length > 0){
        this.permissions.forEach(item => {
          this.stations.forEach((key, i) => {
            if(item.id === key.key){ this.confirmedStations.push(this.stations[i]); }
          })
          this.roles.controls.push(
            this.formBuilder.group({
              uuid: [item.uuid],
              libelle: [item.nom],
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

  reset() {
    this.form.reset();
    this.uploadService.setDataForFileUpload('');
  }

  onClose() {
    this.form.reset()
    this.activeModal.close('ferme');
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
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);

      const submittion = this.userService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'USER_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'USER_ADD', payload: res.data});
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
  get roles() { return this.form.get('roles') as FormArray; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}