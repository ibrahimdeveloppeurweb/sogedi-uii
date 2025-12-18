import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Agent } from '@core/models/rh/agent';
import { AgentService } from '@core/services/rh/agent.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Location } from '@angular/common';
import { AgentAddComponent } from '../agent-add/agent-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { NgxPermissionsService } from 'ngx-permissions';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Contrat } from '@core/models/rh/contrat';
import { Absence } from '@core/models/rh/absence';
import { Mission } from '@core/models/rh/mission';
import { ContratService } from '@core/services/rh/contrat.service';
import { AbsenceService } from '@core/services/rh/absence.service';
import { MissionService } from '@core/services/rh/mission.service';
import { ContratAddComponent } from '../../contrat/contrat-add/contrat-add.component';
import Swal from 'sweetalert2';
import { ContratShowComponent } from '../../contrat/contrat-show/contrat-show.component';
import { AbsenceAddComponent } from '@pages/rh/demande/absence/absence-add/absence-add.component';
import { Globals } from '@core/helpers/globals';
import { Conge } from '@core/models/rh/conge';
import { CongeService } from '@core/services/rh/conge.service';

@Component({
  selector: 'app-agent-show',
  templateUrl: './agent-show.component.html',
  styleUrl: './agent-show.component.scss'
})
export class AgentShowComponent implements OnInit {
  agent: Agent;
  breadCrumbItems!: Array<{}>;
  publicUrl = environment.publicUrl;  
  currentUser = Globals.user;
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  type: string = 'AGENT'
  contrats: Contrat[] = [];
  absences: Absence[] = [];
  missions: Mission[] = [];
  conges: Conge[] = [];

  constructor(
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private location: Location,
    private route: ActivatedRoute,
    private modaleService: NgbModal,
    private agentService: AgentService,
    private uploadService: FolderUploadService,
    private router: Router,
    private contratService: ContratService,
    private absenceService: AbsenceService,
    private missionService: MissionService,
    private congesService : CongeService

  ) {
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();

  }

  ngOnInit(): void {
    this.getBreadCrumbItems() 
    this.getAgent()
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'RH', active: true },
      { label: 'Agents', active: true }
    ];
  }

  getAgent() {
    this.agentService.show(this.route.snapshot.params['id']).subscribe((res:any) => {
      if(res) {
        this.agent = res;
        const filesContent = this.uploadService.onLoadFiles(this.agent.folder);
        this.files = filesContent.files;
        this.inFiles = filesContent.inFiles;
      }
     
    })
  }
  onEdit(agent: Agent) {
      this.router.navigateByUrl(`/admin/rh/agents/add/${agent.uuid}`)
    }
    
    onPrint(agent: Agent){
      this.agentService.printer('SHOW', this.currentUser.uuid, agent.uuid);
    }

  goBack() {
    this.location.back();
  }

  onChangeLoad(type): void {
    this.missions = []
    this.absences = []
    this.contrats = []
    this.conges = []
    if(type === 'AGENT'){
      if(!this.agent) {
        this.agentService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) { return this.agent = res; }
        });
      }
    }  else if (type === 'CONTRAT'){
      this.getContrat()
    }  else if (type === 'ABSENCE'){
      this.absenceService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
        if (res) { return this.absences = res; }
      });
    } else if (type === 'MISSION'){
     this.getMission()
    } else if (type === 'CONGES'){
      this.congesService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
        if (res) { return this.conges = res; }
      });
    }
  }

  onViewFilter(bool, type?) {
    if(type == 'CONTRAT') {
      this.type = 'CONTRAT'
      this.onChangeLoad(this.type)
    } else if(type == 'ABSENCE') {
      this.type = 'ABSENCE'
      this.onChangeLoad(this.type)
    } else if(type == 'MISSION') {
      this.type = 'MISSION'
      this.onChangeLoad(this.type)
    }  else if(type == 'CONGES') {
      this.type = 'CONGES'
      this.onChangeLoad(this.type)
    } 
  }

  getAvatarImage(data:any) {
    return data?.fullPath ? `${this.publicUrl}/${data?.fullPath}` : 'assets/images/avatars/avatar.png';
  }
  getEtatBadgeColor(etat: string){
    let badgeColor = '';
    if (etat=== 'RESILIE') {
      badgeColor = 'danger'
    } else if (etat === 'ACTIF') {
      badgeColor = 'success'
    } else if (etat === 'INACTIF') {
      badgeColor = 'warning'
    } 
      return badgeColor
    
  }

   getNiveauBadgeColor(niveau:string) {
    let badge = '';
    if(niveau === 'REJETE') {
      badge = 'danger'
    } else if(niveau === 'VALIDE') {
      badge = 'success'
    } else if(niveau === 'ATTENTE') {
      badge = 'warning'
    } else {
      badge = 'secondary'
    }
    return badge
  }

  onShowContrat(contrat){
    this.openModal(ContratShowComponent, 'xl', true, 'static', false, false, '', { contrat: contrat })

  }
  onEditContrat(contrat){
      this.openModal(ContratAddComponent, 'xl', true, 'static', false, false, '',{ edit: true, contrat: contrat })

  }
  onDeleteContrat(contrat){
     const swalWithBootstrapButtons = Swal.mixin({
          customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
          buttonsStyling: false
        });
        swalWithBootstrapButtons.fire({
          title: "Spprimer",
          text: "Voulez-vous supprimer cet enregistrement ?",
          icon: "question",
          showCancelButton: true,
          confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
          cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
          reverseButtons: true
        }).then((result) => {
          if (result.isConfirmed) {
            const deletion = this.contratService.delete(contrat.uuid).subscribe((res) => {
              if (res.status === 'success') {
                this.getContrat()
              }
            })
          } else if (result.dismiss === Swal.DismissReason.cancel) {}
        });
  }
  printerContrat(contrat){
      this.contratService.printer('SHOW', this.currentUser.uuid, contrat.uuid);

  }

  onEditMission(item){
    this.router.navigateByUrl(`/admin/rh/missions/add/${item.uuid}`)
    }
    printerMission(mission){
         this.missionService.printer('SHOW', this.currentUser.uuid, mission.uuid);
    }

  showAbsence(absence){
   this.router.navigateByUrl(`/admin/rh/demande/absence/show/${absence.list.uuid}`);

  }

editAbsence(absence){
  this.openModal(AbsenceAddComponent, 'xl', true, 'static', false, false, '',{ edit: true, absence: absence })
}

printerAbsence(absence){
 this.absenceService.printer('SHOW', this.currentUser.uuid, absence.uuid);
}
getContrat(){
     this.contratService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
        if (res) { return this.contrats = res; }
      });
  }

  getMission(){
    this.missionService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) { return this.missions = res; }
        });
  }

   
  
handleSelectionChangeMission($event){

  }
  onShowMission(item){
    this.router.navigateByUrl(`/admin/rh/missions/show/${item.uuid}`)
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
    const modalRef = this.modaleService?.open(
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
        this.getAgent();
      } else if (result === 'new') {
        this.getContrat();
      }
    }, (reason) => {});
  }





}
