import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Globals } from '@core/helpers/globals';
import { Agent } from '@core/models/rh/agent';
import { Permission } from '@core/models/security/permission';
import { User } from '@core/models/security/user';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AgentService } from '@core/services/rh/agent.service';
import { UtilisateurService } from '@core/services/setting/utilisateur.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { UserAddComponent } from '../user-add/user-add.component';
import { UserEditPasswordComponent } from '../user-edit-password/user-edit-password.component';
import Swal from 'sweetalert2';
import { SignatureComponent } from '@shared/components/signature/signature.component';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss'
})
export class UserProfileComponent implements OnInit{
  public url = environment.publicUrl;
  publicUrl = environment.publicUrl;
  form: FormGroup;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;

  userSession = Globals.user;
  user: User;
  agent: Agent;
  userRules : Permission[] = [];
  dtOptions: any = {};
  uuidUserConnect: any;
  userToken: any;
  agentId: any;
  file: any[] = [];
  inFile: any[] = [];
  fileContent: any;

  fileS: any[] = [];
  inFileS: any[] = [];
  fileContentS: any;

  constructor(
    private auth: TokenStorageService,
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private agentService: AgentService,
    public userService: UtilisateurService,
    private uploadService: FolderUploadService,
    private permissionsService: NgxPermissionsService,
    @Inject(DOCUMENT) private document: Document
  ) {
    const permission = JSON.parse(localStorage.getItem('permission-agr')) ? JSON.parse(localStorage.getItem('permission-agr')) : [];
    this.permissionsService.loadPermissions(permission);
    this.userToken = JSON.parse(localStorage.getItem('token-agr-data'));
    this.newForm();
    this.userService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
      if (res) {
        this.user = res;
        this.userRules = this.user.droits;
        if (this.user.agent && this.user.agent.uuid) {
          this.agentId = this.user.agent.uuid;
          this.agentService.show(this.user.agent.uuid).subscribe((agentRes: any) => {
            if (agentRes) {
              this.agent = agentRes;
              this.f['agent'].setValue(agentRes.uuid);
              this.editForm();
            }
          }, error => {
            console.error('Erreur lors de la récupération de l\'agent:', error);
          });
        } else {
          console.warn('Aucun agent associé à cet utilisateur');
        }
        
        return this.user;
      }
      return null;
    }, error => {
      console.error('Erreur lors de la récupération de l\'utilisateur:', error);
    });
    
    this.uuidUserConnect = this.route.snapshot.params['id'];
  }

  ngOnInit() {
    this.dtOptions = Globals.dataTable;
  }
  
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      agent: [null],
    });
  }
  
  editForm() {
    const data = {...this.agent};
    this.form.patchValue(data);
    this.f['situationMatrimoniale'].setValue(data.situationMatrimoniale)
    this.f['agent'].setValue(data.uuid)
    this.fileContent = this.uploadService.onLoadFile(this.agent.file)
    this.file = this.fileContent.file;
    this.inFile = this.fileContent.inFile;
    this.fileContentS = this.uploadService.onLoadFiles(this.agent.folder)
  }

  onSubmit() {
    if (!this.agent || !this.agent.uuid) {
      console.error('Aucun agent disponible pour la mise à jour');
      Swal.fire('Erreur', 'Aucun agent trouvé pour cette opération.', 'error');
      return;
    }
    const form = this.form.value;
    const file = this.uploadService.getDataFileUpload();
    const files = this.uploadService.getDataFolderUpload();
    const data = this.uploadService.onSaveFormData(form, files, file);
    this.agentService.photo(data).subscribe(
      res => {
        if (res.status === 'success') {
          this.uploadService.setDataForFileUpload(null);
          this.uploadService.setDataForFolderUpload(null);
          this.agent = res.data;
          console.log('Agent mis à jour:', this.agent);

          if (res?.data?.file) {
            this.auth.setProfileToken(res.data.file.fullPath);
          }
          this.document.location.reload();
        }
      },
      error => {
        console.error('Erreur lors de la mise à jour:', error);
        Swal.fire('Erreur', 'Une erreur est survenue lors de la mise à jour de la photo.', 'error');
      }
    );
  }

  addSignature(){
    this.agentService.setAgent(this.agent)
    this.modal(SignatureComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  editUtilisateur(user: User) {
    this.openModal(UserAddComponent, 'xl', true, 'static', false, false, '', { edit: true, user: user })

  }

  editMotPass(row) {
    this.userService.setUtilisateur(row);
    this.userService.edit = true;
    this.modal(UserEditPasswordComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  delete(row: any) {
    Swal.fire({
      title: '<span class="fs-5 fw-semibold text-danger"><i class="ri-delete-bin-line me-2"></i>Suppression</span>',
      html: '<div class="mt-2">Voulez-vous vraiment supprimer cet enregistrement ?</div>',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      confirmButtonText: '<i class="ri-delete-bin-line"></i> Supprimer',
      cancelButtonText: '<i class="ri-close-line"></i> Annuler',
      confirmButtonColor: '#e3342f',
      cancelButtonColor: '#6c757d',
      customClass: {
        popup: 'rounded-4 shadow-lg p-3',
        confirmButton: 'btn btn-danger px-4',
        cancelButton: 'btn btn-outline-secondary px-4',
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService.delete(row.uuid).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              Swal.fire({
                title: '<i class="ri-check-line text-success fs-3"></i>',
                html: '<div class="mt-2">La suppression a été effectuée avec succès !</div>',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
              });
              this.back();
            }
          },
          error: () => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
          }
        });
      }
    });
  }

  printerUser(row): void {
    this.userService.printer('SHOW', this.userSession.uuid, row.uuid);
  }

  back() {
    this.location.back();
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }
  openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        
      }
    }, (reason) => {});
  }
  
  get f() {return this.form.controls;}
}